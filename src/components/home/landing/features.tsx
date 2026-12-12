import {
  Code2,
  LayoutTemplate,
  MessagesSquare,
  MonitorSmartphone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Section, SectionHeading } from "@/components/home/landing/section";

const FEATURES = [
  {
    icon: Sparkles,
    title: "Prompt to a full site",
    description:
      "Describe pages, sections, and flows in plain English. Appbuilder writes real components and content — not a mockup that dies on contact with a browser.",
  },
  {
    icon: MonitorSmartphone,
    title: "Live preview, real code",
    description:
      "Switch between an interactive sandbox preview and the source files behind it. Every change is one click away from the code that made it.",
  },
  {
    icon: MessagesSquare,
    title: "Iterate in conversation",
    description:
      "Ask for a new section, a tighter layout, or a different tone. Appbuilder edits the actual files in your project so revisions never drift from the build.",
  },
  {
    icon: LayoutTemplate,
    title: "Start fast with templates",
    description:
      "Landing pages, portfolios, dashboards, and tools — launch from 20+ proven starters, then make them unmistakably yours.",
  },
  {
    icon: Code2,
    title: "A stack you can keep",
    description:
      "Next.js 16, React, TypeScript, Tailwind CSS, and shadcn/ui. Readable, exportable code that any developer can pick up and extend.",
  },
  {
    icon: ShieldCheck,
    title: "Private, secure workspaces",
    description:
      "Every build runs in an isolated sandbox and belongs to your account. No shared workspaces, no leaked projects, no surprise dependencies.",
  },
];

/**
 * Feature grid describing the builder's actual capabilities and output.
 */
export function Features() {
  return (
    <Section id="features">
      <SectionHeading
        eyebrow="Features"
        title="Everything you need from idea to launch"
        description="A complete build workspace — not a demo that stops at a screenshot. Design, preview, iterate, and take the code with you."
      />

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map(({ icon: Icon, title, description }) => (
          <div
            key={title}
            className="group relative overflow-hidden rounded-3xl border border-border/60 bg-card/40 p-6 backdrop-blur-sm transition-colors hover:border-primary/25 hover:bg-card/70 dark:hover:border-red-400/25"
          >
            <div
              aria-hidden
              className="absolute -top-10 -right-10 size-28 rounded-full bg-primary/5 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100 dark:bg-primary/15"
            />
            <div className="relative flex size-10 items-center justify-center rounded-2xl border border-border/60 bg-background/60 text-primary shadow-sm dark:text-red-400">
              <Icon className="size-5" />
            </div>
            <h3 className="relative mt-5 text-base font-medium tracking-tight">
              {title}
            </h3>
            <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">
              {description}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
