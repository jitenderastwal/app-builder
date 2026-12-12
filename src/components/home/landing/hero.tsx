import Link from "next/link";
import { Show } from "@clerk/nextjs";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PromptInput } from "@/components/home/prompt-input";

const PROOF_POINTS = [
  "20+ starter templates",
  "Live sandbox preview",
  "Real Next.js code",
  "Export anytime",
];

const STACK = [
  "Next.js 16",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "shadcn/ui",
  "Prisma",
];

/**
 * Above-the-fold hero: positioning, primary calls to action, and the prompt
 * composer (the product's core interaction) as a working demo.
 */
export function Hero() {
  return (
    <section className="relative mx-auto flex w-full max-w-5xl flex-col items-center px-6 pt-32 pb-16 text-center sm:pt-40 sm:pb-24">
      <Badge
        variant="outline"
        className="h-7 gap-1.5 rounded-full border-border/60 bg-background/60 px-3 text-xs font-medium backdrop-blur-sm"
      >
        <Sparkles className="size-3.5 text-primary dark:text-red-400" />
        The AI website builder for people who ship
      </Badge>

      <h1 className="mt-6 max-w-4xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
        Describe your website.
        <span className="mt-1 block text-primary dark:text-red-400">
          Appbuilder builds it.
        </span>
      </h1>

      <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
        Appbuilder turns plain English into a live, responsive website — complete with
        production-grade Next.js code. Describe it, watch it build, refine it in
        chat, and keep every file.
      </p>

      <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
        <Show when="signed-out">
          <Button asChild size="lg" className="h-11 px-6">
            <Link href="/sign-in">
              Start building free
              <ArrowRight />
            </Link>
          </Button>
        </Show>
        <Show when="signed-in">
          <Button asChild size="lg" className="h-11 px-6">
            <Link href="/#build">
              Start building
              <ArrowRight />
            </Link>
          </Button>
        </Show>
        <Button asChild size="lg" variant="outline" className="h-11 px-6">
          <Link href="#how-it-works">See how it works</Link>
        </Button>
      </div>

      <div id="build" className="mt-14 w-full max-w-2xl scroll-mt-28 text-left">
        <div className="mb-3 flex items-center justify-between px-1">
          <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Try a prompt
          </span>
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span className="size-1.5 animate-pulse rounded-full bg-primary dark:bg-red-400" />
            Appbuilder is ready
          </span>
        </div>
        <PromptInput compact />
      </div>

      <p className="mt-5 text-xs text-muted-foreground">
        Free to start · No credit card · Your code is always yours
      </p>

      <ul className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
        {PROOF_POINTS.map((point) => (
          <li
            key={point}
            className="flex items-center gap-2 text-xs text-muted-foreground"
          >
            <Check className="size-3.5 text-primary dark:text-red-400" />
            {point}
          </li>
        ))}
      </ul>

      <div className="mt-16 w-full max-w-3xl border-y border-border/40 py-6">
        <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-muted-foreground/70">
          Built on a stack you can keep
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-medium text-muted-foreground/80">
          {STACK.map((name) => (
            <span key={name}>{name}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
