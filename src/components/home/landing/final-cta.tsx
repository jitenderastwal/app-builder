import Link from "next/link";
import { Show } from "@clerk/nextjs";
import { ArrowRight, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/home/landing/section";

/**
 * Full-width closing CTA with the same grid-and-glow treatment as the hero.
 */
export function FinalCta() {
  return (
    <Section className="pt-4 pb-24 sm:pt-8">
      <div className="relative overflow-hidden rounded-4xl border border-primary/20 bg-card/60 px-6 py-14 text-center shadow-xl backdrop-blur-sm sm:px-16 sm:py-20 dark:border-red-400/20">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(to right, color-mix(in oklch, var(--border) 60%, transparent) 1px, transparent 1px),
              linear-gradient(to bottom, color-mix(in oklch, var(--border) 60%, transparent) 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
            maskImage:
              "radial-gradient(ellipse 70% 80% at 50% 50%, black 10%, transparent 75%)",
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 left-1/2 size-72 -translate-x-1/2 rounded-full bg-primary/15 blur-3xl dark:bg-primary/25"
        />

        <div className="relative flex flex-col items-center">
          <Badge
            variant="outline"
            className="h-7 gap-1.5 rounded-full border-border/60 bg-background/60 px-3 text-xs font-medium backdrop-blur-sm"
          >
            <Sparkles className="size-3.5 text-primary dark:text-red-400" />
            Start free today
          </Badge>

          <h2 className="mt-6 max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Your next website starts with one sentence.
          </h2>
          <p className="mt-4 max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
            Describe it, watch it build, and ship something real. Free to start,
            no credit card, and the code is always yours.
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
                  Continue building
                  <ArrowRight />
                </Link>
              </Button>
            </Show>
            <Button asChild size="lg" variant="outline" className="h-11 px-6">
              <Link href="#features">Explore features</Link>
            </Button>
          </div>

          <p className="mt-5 text-xs text-muted-foreground">
            Free plan · No credit card · Cancel anytime
          </p>
        </div>
      </div>
    </Section>
  );
}
