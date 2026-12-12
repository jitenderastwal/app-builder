import type { ReactNode } from "react";
import { Download, FileCode2, Layers, Lock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Section, SectionHeading } from "@/components/home/landing/section";

const CODE_LINES: ReactNode[] = [
  <span key="l1">
    <span className="text-[#c4a7ff]">import</span>
    <span className="text-white/75"> {"{ Hero, Pricing, Faq }"} </span>
    <span className="text-[#c4a7ff]">from</span>
    <span className="text-[#86efac]"> &quot;@/components&quot;</span>;
  </span>,
  <span key="l2">&nbsp;</span>,
  <span key="l3">
    <span className="text-[#c4a7ff]">export const</span>
    <span className="text-[#7dd3fc]"> plans</span>
    <span className="text-white/75"> = [</span>
  </span>,
  <span key="l4">
    <span className="text-white/75">{"  { name: "}</span>
    <span className="text-[#fcd34d]">&quot;Taster&quot;</span>
    <span className="text-white/75">, price: </span>
    <span className="text-[#f0abfc]">18</span>
    <span className="text-white/75"> {"},"}</span>
  </span>,
  <span key="l5">
    <span className="text-white/75">{"  { name: "}</span>
    <span className="text-[#fcd34d]">&quot;Regular&quot;</span>
    <span className="text-white/75">, price: </span>
    <span className="text-[#f0abfc]">32</span>
    <span className="text-white/75"> {"},"}</span>
  </span>,
  <span key="l6">
    <span className="text-white/75">{"  { name: "}</span>
    <span className="text-[#fcd34d]">&quot;Cafe&quot;</span>
    <span className="text-white/75">, price: </span>
    <span className="text-[#f0abfc]">54</span>
    <span className="text-white/75"> {"},"}</span>
  </span>,
  <span key="l7" className="text-white/75">];</span>,
  <span key="l8">&nbsp;</span>,
  <span key="l9">
    <span className="text-[#c4a7ff]">export default function</span>
    <span className="text-[#7dd3fc]"> Page</span>
    <span className="text-white/75">() {"{"}</span>
  </span>,
  <span key="l10" className="text-[#c4a7ff]">  return</span>,
  <span key="l11" className="text-white/75">    &lt;main className=</span>,
  <span key="l12">
    <span className="text-[#86efac]">
      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&quot;min-h-screen bg-stone-50&quot;
    </span>
    <span className="text-white/75">&gt;</span>
  </span>,
  <span key="l13">
    <span className="text-white/75">{"      <"}</span>
    <span className="text-[#7dd3fc]">Hero</span>
    <span className="text-white/75"> eyebrow=</span>
    <span className="text-[#86efac]">&quot;Single-origin, delivered&quot;</span>
    <span className="text-white/75"> /&gt;</span>
  </span>,
  <span key="l14">
    <span className="text-white/75">{"      <"}</span>
    <span className="text-[#7dd3fc]">Pricing</span>
    <span className="text-white/75"> plans=</span>
    <span className="text-white/75">{"{plans} /"}</span>
    <span className="text-white/75">&gt;</span>
  </span>,
  <span key="l15">
    <span className="text-white/75">{"      <"}</span>
    <span className="text-[#7dd3fc]">Faq</span>
    <span className="text-white/75"> /&gt;</span>
  </span>,
  <span key="l16" className="text-white/75">    &lt;/main&gt;</span>,
  <span key="l17" className="text-white/75">  );</span>,
  <span key="l18" className="text-white/75">{"}"}</span>,
];

const NOTES = [
  {
    icon: FileCode2,
    title: "Real files, not screenshots",
    description:
      "Browse the full project tree and open any component, page, or config file.",
  },
  {
    icon: Layers,
    title: "Every iteration is kept",
    description:
      "Each build becomes a version you can revisit, compare, and restore.",
  },
  {
    icon: Download,
    title: "Yours to take",
    description:
      "Copy files, export the codebase, or keep building with the AI in-browser.",
  },
];

/**
 * Side-by-side preview and code showcase, mirroring the project workspace's
 * Preview / Code split.
 */
export function Showcase() {
  return (
    <Section id="showcase">
      <SectionHeading
        eyebrow="Preview & code"
        title="See what Appbuilder builds — and the code behind it."
        description="Every project opens with a live preview and a complete file tree. Inspect it, copy it, or keep iterating. No black box."
      />

      <div className="mt-12 overflow-hidden rounded-4xl border border-border/60 bg-card/40 shadow-2xl backdrop-blur-sm">
        <div className="flex h-11 items-center gap-2 border-b border-border/60 px-4">
          <div className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-red-400/80" />
            <span className="size-2.5 rounded-full bg-amber-400/80" />
            <span className="size-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <div className="mx-auto hidden max-w-xs flex-1 items-center justify-center gap-2 rounded-full border border-border/50 bg-background/50 px-3 py-1 text-[11px] text-muted-foreground sm:flex">
            <Lock className="size-3" />
            preview.appbuilder.dev/aurora
          </div>
          <Badge
            variant="secondary"
            className="ml-auto h-6 gap-1.5 rounded-full text-[10px] sm:ml-0"
          >
            <span className="size-1.5 rounded-full bg-emerald-500" />
            Live preview
          </Badge>
        </div>

        <div className="grid lg:grid-cols-[1.05fr_1fr]">            <div className="relative bg-linear-to-b from-muted/30 to-background/40 p-4 sm:p-6">
            <div className="overflow-hidden rounded-2xl border border-border/50 bg-background/80 shadow-sm">
              <div className="flex items-center justify-between border-b border-border/50 px-3 py-2">
                <div className="flex items-center gap-1.5">
                  <span className="flex size-4 items-center justify-center rounded-full bg-primary text-[7px] font-bold text-primary-foreground">
                    a
                  </span>
                  <span className="text-[10px] font-semibold tracking-tight">
                    aurora
                  </span>
                </div>
                <div className="hidden items-center gap-2.5 text-[9px] text-muted-foreground sm:flex">
                  <span>Coffee</span>
                  <span>Story</span>
                  <span>Plans</span>
                </div>
                <span className="rounded-full bg-primary px-2 py-0.5 text-[8px] font-medium text-primary-foreground">
                  Subscribe
                </span>
              </div>

              <div className="p-3 sm:p-4">
                <div className="grid gap-3 sm:grid-cols-[1.15fr_1fr]">
                  <div className="space-y-2">
                    <span className="inline-flex rounded-full border border-border/60 px-1.5 py-0.5 text-[7px] text-muted-foreground">
                      Single-origin, delivered
                    </span>
                    <div className="h-2.5 w-full rounded-full bg-foreground/25" />
                    <div className="h-2.5 w-4/5 rounded-full bg-foreground/20" />
                    <div className="h-1.5 w-full rounded-full bg-muted-foreground/20" />
                    <div className="h-1.5 w-3/4 rounded-full bg-muted-foreground/15" />
                    <div className="flex gap-1.5 pt-1">
                      <span className="h-4 w-14 rounded-full bg-primary" />
                      <span className="h-4 w-11 rounded-full border border-border/70" />
                    </div>
                  </div>
                  <div className="relative aspect-square overflow-hidden rounded-xl border border-border/40 bg-linear-to-br from-primary/30 via-primary/10 to-transparent">
                    <div className="absolute top-1/4 left-1/4 size-10 rotate-6 rounded-md border border-primary/30 bg-background/60 shadow-sm" />
                    <div className="absolute top-1/2 left-1/2 size-8 -rotate-12 rounded-md border border-primary/30 bg-background/70 shadow-sm" />
                    <div className="absolute right-3 bottom-3 left-3 h-1 rounded-full bg-foreground/10" />
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-3 gap-2">
                  {["Taster", "Regular", "Cafe"].map((name, index) => (
                    <div
                      key={name}
                      className="rounded-lg border border-border/50 bg-background/60 p-1.5"
                    >
                      <p className="text-[7px] font-medium text-muted-foreground">
                        {name}
                      </p>
                      <p className="mt-0.5 text-[10px] font-semibold tracking-tight">
                        ${[18, 32, 54][index]}
                        <span className="text-[7px] font-normal text-muted-foreground">
                          /mo
                        </span>
                      </p>
                      <div className="mt-1.5 space-y-1">
                        <div className="h-0.5 w-full rounded-full bg-muted-foreground/20" />
                        <div className="h-0.5 w-4/5 rounded-full bg-muted-foreground/20" />
                        <div
                          className={
                            index === 1
                              ? "mt-1 h-3 rounded-full bg-primary"
                              : "mt-1 h-3 rounded-full border border-border/70"
                          }
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between rounded-xl border border-border/50 bg-background/60 px-3 py-2">
              <span className="text-[10px] text-muted-foreground">
                Responsive · Accessible · Fast
              </span>
              <span className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
                <span className="size-1.5 rounded-full bg-emerald-500" />
                All checks passed
              </span>
            </div>
          </div>

          <div className="flex min-w-0 flex-col border-t border-border/60 bg-[#0c0a09] lg:border-t-0 lg:border-l">
            <div className="flex items-center gap-1 overflow-x-auto border-b border-white/10 px-2 py-2">
              <span className="rounded-md bg-white/10 px-2 py-1 text-[10px] font-medium whitespace-nowrap text-white/90">
                app/page.tsx
              </span>
              <span className="rounded-md px-2 py-1 text-[10px] whitespace-nowrap text-white/40">
                hero.tsx
              </span>
              <span className="hidden rounded-md px-2 py-1 text-[10px] whitespace-nowrap text-white/40 sm:inline">
                pricing.tsx
              </span>
              <span className="ml-auto hidden rounded-full border border-white/10 px-2 py-0.5 text-[9px] text-white/40 sm:inline">
                TypeScript
              </span>
            </div>

            <div className="flex min-h-[300px] flex-1">
              <div className="hidden w-36 shrink-0 border-r border-white/10 py-3 pl-3 font-mono text-[10px] leading-6 text-white/40 sm:block">
                <p>app</p>
                <p className="pl-3 text-white/80">page.tsx</p>
                <p className="pl-3">layout.tsx</p>
                <p className="mt-2">components</p>
                <p className="pl-3">hero.tsx</p>
                <p className="pl-3">pricing.tsx</p>
                <p className="pl-3">faq.tsx</p>
                <p className="mt-2">lib</p>
                <p className="pl-3">utils.ts</p>
                <p className="mt-2">package.json</p>
              </div>

              <pre className="flex-1 overflow-x-auto p-3 font-mono text-[10.5px] leading-5 sm:text-[11px]">
                <code>
                  {CODE_LINES.map((line, index) => (
                    <div key={index} className="flex whitespace-pre">
                      <span className="mr-3 w-4 shrink-0 text-right text-white/20 select-none">
                        {index + 1}
                      </span>
                      <span className="text-white/80">{line}</span>
                    </div>
                  ))}
                </code>
              </pre>
            </div>

            <div className="flex items-center justify-between border-t border-white/10 px-3 py-2 text-[10px] text-white/40">
              <span>TypeScript · UTF-8</span>
              <span className="flex items-center gap-1.5">
                <span className="size-1.5 rounded-full bg-emerald-500" />
                Saved
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        {NOTES.map(({ icon: Icon, title, description }) => (
          <div
            key={title}
            className="flex gap-3 rounded-2xl border border-border/50 bg-card/30 p-4 backdrop-blur-sm"
          >
            <Icon className="mt-0.5 size-4 shrink-0 text-primary dark:text-red-400" />
            <div>
              <p className="text-sm font-medium">{title}</p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
