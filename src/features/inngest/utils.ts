import { Sandbox } from "@e2b/code-interpreter";
import { createOpenRouter } from "@openrouter/ai-sdk-provider";

/** Model that writes the code (any tool-capable OpenRouter model id). */
export const CODE_MODEL = process.env.OPENROUTER_CODE_MODEL || "anthropic/claude-sonnet-5.5";

/** Cheap model for the fragment title and the reply shown in chat. */
export const TEXT_MODEL = process.env.OPENROUTER_TEXT_MODEL || "anthropic/claude-haiku-5.5";

let openrouterClient: ReturnType<typeof createOpenRouter> | undefined;

/** OpenRouter provider for the Vercel AI SDK, created on first use. */
export function openrouter(modelId: string) {
  if (!openrouterClient) {
    const apiKey = process.env.OPENROUTER_API_KEY;
    if (!apiKey) {
      throw new Error("OPENROUTER_API_KEY is not set");
    }
    openrouterClient = createOpenRouter({ apiKey, appName: "Appbuilder" });
  }
  return openrouterClient(modelId);
}

/** Pull the `<task_summary>…</task_summary>` block out of the agent's text. */
export function extractTaskSummary(text: string): string | undefined {
  const match = text.match(/<task_summary>[\s\S]*?<\/task_summary>/);
  return match?.[0];
}

export async function connectSandbox(sandboxId: string) {
  return Sandbox.connect(sandboxId);
}
