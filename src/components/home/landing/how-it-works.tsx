import { MessageSquareText, Rocket, Wand2 } from "lucide-react";
import { Section, SectionHeading } from "@/components/home/landing/section";

const STEPS = [
  {
    number: "01",
    icon: MessageSquareText,
    title: "Describe your idea",
    description:
      "Tell Appbuilder what you're building, who it's for, and the feel you want. Pick a starter template if you'd rather begin with a proven layout.",
  },
  {
    number: "02",
    icon: Wand2,
    title: "Watch it build",
    description:
      "Appbuilder plans the sections, writes the components, and streams a live, interactive preview in seconds — all inside a secure sandbox.",
  },
  {
    number: "03",
    icon: Rocket,
    title: "Refine and ship",
    description:
      "Request changes in plain English until every detail feels right. Then share the preview with your team or take the code with you.",
  },
];

/**
 * Three-step explanation of the build flow.
 */
export function HowItWorks() {
  return (
    <Section id="how-it-works">
      <SectionHeading
        eyebrow="How it works"
        title="From idea to a working site in three steps"
        description="No setup, no scaffolding, no blank canvas staring back at you. Just describe what you need."
      />

      <div className="relative mt-12 grid gap-4 lg:grid-cols-3">
        <div
          aria-hidden
          className="absolute top-16 right-[16%] left-[16%] hidden border-t border-dashed border-border/70 lg:block"
        />
        {STEPS.map(({ number, icon: Icon, title, description }) => (
          <div
            key={number}
            className="relative rounded-3xl border border-border/60 bg-card/40 p-6 backdrop-blur-sm"
          >
            <div className="flex items-start justify-between">
              <span className="font-mono text-xs tracking-widest text-muted-foreground/70">
                {number}
              </span>
              <div className="flex size-10 items-center justify-center rounded-2xl border border-border/60 bg-background/70 text-primary shadow-sm dark:text-red-400">
                <Icon className="size-5" />
              </div>
            </div>
            <h3 className="mt-8 text-base font-medium tracking-tight">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {description}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
