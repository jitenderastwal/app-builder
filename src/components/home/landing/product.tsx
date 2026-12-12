import { Code2, Eye, Sparkles } from "lucide-react";
import { AppbuilderMark } from "@/components/brand/appbuilder-logo";
import { Badge } from "@/components/ui/badge";
import { Section, SectionHeading } from "@/components/home/landing/section";

const PRINCIPLES = [
  {
    icon: Sparkles,
    title: "Start from outcomes, not templates",
    description:
      "Tell Appbuilder what the page needs to do. It plans the structure, copy, and components around your description instead of forcing you into a preset layout.",
  },
  {
    icon: Eye,
    title: "See it before you ship it",
    description:
      "Every change renders live in a secure sandbox, so you can click through the real thing — not a static screenshot or a preview that never quite matches.",
  },
  {
    icon: Code2,
    title: "Keep the code, not just the canvas",
    description:
      "Open any file, copy it out, or keep building in Next.js, TypeScript, and Tailwind. You leave with a codebase, not a locked-in page.",
  },
];

/**
 * "What is Appbuilder" section: the core promise on the left, a realistic
 * build-in-progress conversation on the right.
 */
export function Product() {
  return (
    <Section id="product" className="pt-4 sm:pt-8">
      <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            align="left"
            eyebrow="Meet Appbuilder"
            title="Not a template. A builder that thinks in websites."
          />
          <p className="mt-5 max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
            Most tools make you pick a template and bend it to your needs. Appbuilder
            starts from your words and builds the page you actually described —
            layout, copy, components, and styling — in an isolated sandbox. Then
            you refine it conversationally, one message at a time.
          </p>

          <div className="mt-8 flex flex-col gap-3">
            {PRINCIPLES.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="flex gap-4 rounded-2xl border border-border/50 bg-card/40 p-4 backdrop-blur-sm transition-colors hover:border-border/80 hover:bg-card/60"
              >
                <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary dark:bg-primary/20 dark:text-red-400">
                  <Icon className="size-4" />
                </div>
                <div>
                  <p className="text-sm font-medium">{title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
          <div
            aria-hidden
            className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-primary/5 blur-3xl dark:bg-primary/10"
          />
          <div className="overflow-hidden rounded-4xl border border-border/60 bg-card/60 shadow-xl backdrop-blur-sm">
            <div className="flex items-center justify-between border-b border-border/60 px-4 py-3">
              <div className="flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-muted-foreground/30" />
                <span className="size-2 rounded-full bg-muted-foreground/30" />
                <span className="size-2 rounded-full bg-muted-foreground/30" />
              </div>
              <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                <AppbuilderMark className="h-3.5 w-auto" />
                Appbuilder
              </div>
              <Badge variant="outline" className="h-5 text-[10px]">
                Appbuilder Max
              </Badge>
            </div>

            <div className="space-y-4 p-4 sm:p-5">
              <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-primary px-3.5 py-2.5 text-xs leading-relaxed text-primary-foreground">
                Build a landing page for a specialty coffee subscription — warm,
                editorial, with pricing and an FAQ.
              </div>

              <div className="flex gap-2.5">
                <div className="flex size-7 shrink-0 items-center justify-center rounded-full border border-border/60 bg-background/80 text-foreground">
                  <AppbuilderMark className="h-3.5 w-auto" />
                </div>
                <div className="max-w-[85%] space-y-3">
                  <p className="rounded-2xl rounded-tl-md bg-muted/60 px-3.5 py-2.5 text-xs leading-relaxed text-muted-foreground">
                    Got it. I&apos;ll start with a warm hero and subscription CTA,
                    then add three tier cards and a short FAQ.
                  </p>

                  <div className="rounded-xl border border-border/50 bg-background/50 p-3">
                    <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground/70">
                      Build progress
                    </p>
                    <ul className="mt-2 space-y-2">
                      {[
                        "Planning the page structure",
                        "Writing components and styles",
                      ].map((step) => (
                        <li
                          key={step}
                          className="flex items-center gap-2 text-xs text-muted-foreground"
                        >
                          <span className="flex size-4 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500">
                            <svg
                              viewBox="0 0 24 24"
                              fill="none"
                              className="size-2.5"
                              aria-hidden
                            >
                              <path
                                d="M20 6 9 17l-5-5"
                                stroke="currentColor"
                                strokeWidth="3"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </span>
                          {step}
                        </li>
                      ))}
                      <li className="flex items-center gap-2 text-xs text-foreground">
                        <span className="flex size-4 items-center justify-center">
                          <span className="size-3 animate-spin rounded-full border-2 border-primary/30 border-t-primary dark:border-red-400/30 dark:border-t-red-400" />
                        </span>
                        Rendering live preview
                      </li>
                    </ul>
                  </div>

                  <div className="overflow-hidden rounded-xl border border-border/50 bg-background/60">
                    <div className="flex items-center gap-1.5 border-b border-border/50 px-3 py-2">
                      <span className="size-1.5 rounded-full bg-muted-foreground/30" />
                      <span className="size-1.5 rounded-full bg-muted-foreground/30" />
                      <span className="size-1.5 rounded-full bg-muted-foreground/30" />
                      <span className="ml-2 h-1.5 w-20 rounded-full bg-muted-foreground/15" />
                    </div>
                    <div className="space-y-2.5 bg-linear-to-br from-primary/10 via-transparent to-transparent p-3">
                      <div className="h-1.5 w-16 rounded-full bg-primary/40 dark:bg-red-400/40" />
                      <div className="h-2.5 w-4/5 rounded-full bg-foreground/20" />
                      <div className="h-2.5 w-3/5 rounded-full bg-foreground/10" />
                      <div className="flex gap-2 pt-1">
                        <div className="h-4 w-14 rounded-full bg-primary/70" />
                        <div className="h-4 w-12 rounded-full border border-border/60" />
                      </div>
                      <div className="grid grid-cols-3 gap-2 pt-1">
                        {[0, 1, 2].map((index) => (
                          <div
                            key={index}
                            className="h-10 rounded-lg border border-border/50 bg-background/40"
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 rounded-full border border-border/60 bg-background/60 px-3 py-2">
                <span className="text-xs text-muted-foreground">
                  Ask for a change…
                </span>
                <span className="ml-auto flex size-6 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="size-3"
                    aria-hidden
                  >
                    <path
                      d="M12 19V5m0 0-6 6m6-6 6 6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
