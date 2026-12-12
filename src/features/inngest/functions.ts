import { prisma } from "@/lib/db";
import { inngest } from "./client";
import { Sandbox } from "@e2b/code-interpreter";
import { MessageRole, MessageType } from "@/generated/prisma/enums";

import { generateText, isStepCount, tool, type ModelMessage } from "ai";
import { z } from "zod";
import { FRAGMENT_TITLE_PROMPT, PROMPT, RESPONSE_PROMPT } from "@/lib/prompt";
import { parseFragmentFiles } from "@/features/projects/fragment-types";
import {
  CODE_MODEL,
  TEXT_MODEL,
  connectSandbox,
  extractTaskSummary,
  openrouter,
} from "./utils";

/** E2B template built from sandbox-templates/nextjs. */
const SANDBOX_TEMPLATE = "c0-build";
/** How long a sandbox (and so its live preview) stays alive. */
const SANDBOX_TIMEOUT_MS = 30 * 60 * 1000;
/** How many earlier chat messages the agent sees as context. */
const HISTORY_LIMIT = 10;
/** Most model turns one build may take. Each turn is one Inngest step. */
const MAX_AGENT_TURNS = 30;

type CodeAgentEventData = { value: string; projectId: string };

/**
 * The agent's tools. Each runs against the build's E2B sandbox; files written
 * are also recorded in `written` so they can be saved with the fragment.
 */
function createSandboxTools(sandboxId: string, written: Record<string, string>) {
  return {
    terminal: tool({
      description: "Run a shell command in the sandbox (cwd is /home/user).",
      inputSchema: z.object({ command: z.string() }),
      execute: async ({ command }) => {
        const buffers = { stdout: "", stderr: "" };
        try {
          const sandbox = await Sandbox.connect(sandboxId);
          const result = await sandbox.commands.run(command, {
            onStdout: (data) => {
              buffers.stdout += data;
            },
            onStderr: (data) => {
              buffers.stderr += data;
            },
          });
          return result.stderr
            ? `${result.stdout}\nstderr:\n${result.stderr}`
            : result.stdout || "(no output)";
        } catch (error) {
          return `Command failed: ${error}\nstdout: ${buffers.stdout}\nstderr: ${buffers.stderr}`;
        }
      },
    }),

    createOrUpdateFiles: tool({
      description:
        "Create or update one or more files in the sandbox. Paths are relative to /home/user (e.g. app/page.tsx).",
      inputSchema: z.object({
        files: z.array(z.object({ path: z.string(), content: z.string() })),
      }),
      execute: async ({ files }) => {
        try {
          const sandbox = await Sandbox.connect(sandboxId);
          for (const file of files) {
            await sandbox.files.write(file.path, file.content);
            written[file.path] = file.content;
          }
          return `Wrote ${files.length} file(s): ${files.map((f) => f.path).join(", ")}`;
        } catch (error) {
          return `Error writing files: ${error}`;
        }
      },
    }),

    readFiles: tool({
      description: "Read files from the sandbox. Use absolute paths like /home/user/app/page.tsx.",
      inputSchema: z.object({ files: z.array(z.string()) }),
      execute: async ({ files }) => {
        try {
          const sandbox = await Sandbox.connect(sandboxId);
          const contents: { path: string; content: string }[] = [];
          for (const file of files) {
            contents.push({ path: file, content: await sandbox.files.read(file) });
          }
          return JSON.stringify(contents);
        } catch (error) {
          return `Error reading files: ${error}`;
        }
      },
    }),
  };
}

export const processTask = inngest.createFunction(
  { id: "process-task", triggers: { event: "app/task.created" } },
  async ({ event, step }) => {
    const result = await step.run("handle-task", async () => {
      return { processed: true, id: event.data.id };
    });

    await step.sleep("pause", "1s");

    return { message: `Task ${event.data.id} complete`, result };
  }
);

export const codeAgentFunction = inngest.createFunction(
  {
    id: "code-agent",
    triggers: { event: "code-agent/run" },
    retries: 4,
    // Runs once all retries are used up. Save an error reply so the chat
    // stops showing the loader forever.
    onFailure: async ({ event, error }) => {
      const projectId = event.data.event.data?.projectId as string | undefined;
      if (!projectId) return;

      const message = error?.message ?? "";
      const content = /\b(402|insufficient credits?)\b/i.test(message)
        ? "The AI provider account is out of credits. Please top up OpenRouter and try again."
        : /\b(429|503)\b|rate limit|overloaded|unavailable|high demand/i.test(message)
          ? "The AI model is busy right now. Please wait a minute and send your message again."
          : "Something went wrong while building this. Please try again.";

      await prisma.message.create({
        data: {
          projectId,
          content,
          role: MessageRole.ASSISTANT,
          type: MessageType.ERROR,
        },
      });
    },
  },
  async ({ event, step }) => {
    const { value, projectId } = event.data as CodeAgentEventData;

    // Files from the latest fragment, so follow-up prompts edit the existing
    // app instead of starting from a blank template.
    const previousFiles = await step.run("get-previous-files", async () => {
      const lastFragment = await prisma.fragment.findFirst({
        where: { message: { projectId } },
        orderBy: { createdAt: "desc" },
      });

      return parseFragmentFiles(lastFragment?.files ?? null);
    });

    const sandboxId = await step.run("create-sandbox", async () => {
      const sandbox = await Sandbox.create(SANDBOX_TEMPLATE, {
        timeoutMs: SANDBOX_TIMEOUT_MS,
        // The preview is shown in an <iframe>, which can't send E2B's
        // traffic-access-token header, so the sandbox URL must be public.
        network: { allowPublicTraffic: true },
      });

      for (const [path, content] of Object.entries(previousFiles)) {
        await sandbox.files.write(path, content);
      }

      return sandbox.sandboxId;
    });

    const history = await step.run("get-previous-messages", async () => {
      const messages = await prisma.message.findMany({
        where: { projectId, type: MessageType.RESULT },
        orderBy: { createdAt: "desc" },
        take: HISTORY_LIMIT + 1,
      });

      // The newest message is the prompt this run was started for; it is
      // added below, so drop it here to avoid sending it twice.
      if (messages[0]?.role === MessageRole.USER && messages[0].content === value) {
        messages.shift();
      }

      return messages
        .slice(0, HISTORY_LIMIT)
        .reverse()
        .map((message) => ({
          role: message.role === MessageRole.ASSISTANT ? "assistant" : "user",
          content: message.content,
        }));
    });

    const messages: ModelMessage[] = [
      ...(history as ModelMessage[]),
      { role: "user", content: value },
    ];
    const files: Record<string, string> = { ...previousFiles };
    let summary = "";

    // The agent loop. Each model turn (plus the tools it calls) is its own
    // Inngest step, so a retry resumes from the last finished turn.
    for (let turn = 0; turn < MAX_AGENT_TURNS && !summary; turn++) {
      const result = await step.run(`agent-turn-${turn}`, async () => {
        const written: Record<string, string> = {};

        const response = await generateText({
          model: openrouter(CODE_MODEL),
          system: PROMPT,
          messages,
          tools: createSandboxTools(sandboxId, written),
          stopWhen: isStepCount(1),
          maxOutputTokens: 16_000,
        });

        return {
          newMessages: response.responseMessages,
          text: response.text,
          toolCallCount: response.toolCalls.length,
          written,
        };
      });

      messages.push(...(result.newMessages as ModelMessage[]));
      Object.assign(files, result.written);
      summary = extractTaskSummary(result.text) ?? "";

      // The model stopped without calling tools or finishing: nudge it on.
      if (!summary && result.toolCallCount === 0) {
        messages.push({
          role: "user",
          content:
            "Continue. Use the tools to finish the task, then reply with only the <task_summary> block.",
        });
      }
    }

    // Files this run actually created or changed.
    const changedFiles = Object.keys(files).filter(
      (path) => files[path] !== previousFiles[path]
    );

    // If the agent wrote code but ran out of turns before printing
    // <task_summary>, keep the work instead of reporting an error.
    if (!summary && changedFiles.length > 0) {
      summary = `<task_summary>Worked on: ${value}\nFiles written: ${changedFiles.join(", ")}</task_summary>`;
    }

    if (!summary || changedFiles.length === 0) {
      await step.run("save-error", async () => {
        await Sandbox.kill(sandboxId).catch(() => undefined);

        return prisma.message.create({
          data: {
            projectId,
            content: "Something went wrong. Please try again.",
            role: MessageRole.ASSISTANT,
            type: MessageType.ERROR,
          },
        });
      });

      return { error: true };
    }

    const [fragmentTitle, responseText] = await Promise.all([
      step.run("generate-fragment-title", async () => {
        const { text } = await generateText({
          model: openrouter(TEXT_MODEL),
          system: FRAGMENT_TITLE_PROMPT,
          prompt: summary,
          // Free models often reason first; reasoning tokens count toward this cap.
          maxOutputTokens: 2000,
        });
        return text.trim() || "Untitled";
      }),
      step.run("generate-response", async () => {
        const { text } = await generateText({
          model: openrouter(TEXT_MODEL),
          system: RESPONSE_PROMPT,
          prompt: summary,
          maxOutputTokens: 2000,
        });
        return text.trim() || "Here you go";
      }),
    ]);

    const sandboxUrl = await step.run("get-sandbox-url", async () => {
      const sandbox = await connectSandbox(sandboxId);
      // Keep the preview alive for a while after the build finishes.
      await sandbox.setTimeout(SANDBOX_TIMEOUT_MS);
      return `https://${sandbox.getHost(3000)}`;
    });

    await step.run("save-result", async () => {
      return prisma.message.create({
        data: {
          projectId,
          content: responseText,
          role: MessageRole.ASSISTANT,
          type: MessageType.RESULT,
          fragments: {
            create: {
              sandboxUrl,
              title: fragmentTitle,
              files,
            },
          },
        },
      });
    });

    return { url: sandboxUrl, title: fragmentTitle, files: changedFiles, summary };
  }
);


// just for testing 
