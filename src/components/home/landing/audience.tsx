import { Building2, PenTool, Rocket, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Section, SectionHeading } from "@/components/home/landing/section";

const AUDIENCES = [
  {
    icon: Rocket,
    title: "Founders & startups",
    description:
      "Validate an idea with a site that looks funded before you are. Launch waitlists, product pages, and MVPs without waiting on an agency.",
    tags: ["MVPs", "Waitlists", "Product launches"],
  },
  {
    icon: PenTool,
    title: "Designers",
    description:
      "Turn concepts into working sites and show clients the real thing — responsive, interactive, and easy to revise after feedback.",
    tags: ["Client concepts", "Interactive work", "Fast revisions"],
  },
  {
    icon: Building2,
    title: "Agencies & freelancers",
    description:
      "Ship more sites per month. Spin up polished first drafts, iterate in minutes, and hand off clean Next.js code to the next team.",
    tags: ["First drafts", "Handoff-ready code", "More output"],
  },
  {
    icon: Users,
    title: "Developers & indie builders",
    description:
      "Skip the scaffolding and stay in real code. Prompt the boilerplate, then take over in TypeScript, Tailwind, and shadcn/ui.",
    tags: ["Next.js", "TypeScript", "Exportable"],
  },
];

/**
 * Who the product is for, framed by the outcome each audience cares about.
 */
export function Audience() {
  return (
    <Section id="audience">
      <SectionHeading
        eyebrow="Who it's for"
        title="Built for people with an idea and a deadline"
        description="Whether you're validating a startup, pitching a client, or prototyping a feature, Appbuilder gets you to something real faster."
      />

      <div className="mt-12 grid gap-4 md:grid-cols-2">
        {AUDIENCES.map(({ icon: Icon, title, description, tags }) => (
          <div
            key={title}
            className="group relative overflow-hidden rounded-3xl border border-border/60 bg-card/40 p-6 backdrop-blur-sm transition-colors hover:border-primary/25 hover:bg-card/70 dark:hover:border-red-400/25 sm:p-7"
          >
            <div
              aria-hidden
              className="absolute -top-16 -right-16 size-40 rounded-full bg-primary/5 blur-3xl"
            />
            <div className="relative flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-2xl border border-border/60 bg-background/70 text-primary shadow-sm dark:text-red-400">
                <Icon className="size-5" />
              </div>
              <h3 className="text-base font-medium tracking-tight">{title}</h3>
            </div>
            <p className="relative mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
              {description}
            </p>
            <div className="relative mt-5 flex flex-wrap gap-1.5">
              {tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="outline"
                  className="rounded-full border-border/60 text-[11px] font-normal text-muted-foreground"
                >
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
