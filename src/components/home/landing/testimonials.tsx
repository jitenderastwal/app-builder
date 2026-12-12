import { Star } from "lucide-react";
import { Section, SectionHeading } from "@/components/home/landing/section";

const TESTIMONIALS = [
  {
    quote:
      "I went from a blank page to a client-ready landing page in one afternoon. The code was clean enough that our developers actually kept it.",
    name: "Maya Chen",
    role: "Founder, Loop Studio",
    initials: "MC",
  },
  {
    quote:
      "I use Appbuilder for first-round concepts. Clients click through a real site instead of squinting at a static mockup — projects move faster.",
    name: "Daniel Okafor",
    role: "Product Designer",
    initials: "DO",
  },
  {
    quote:
      "The preview-and-code split sold me. I prompt the boring 80%, then take over in TypeScript for the parts that need a human.",
    name: "Priya Raman",
    role: "Full-stack Developer",
    initials: "PR",
  },
];

/**
 * Three-up testimonial grid with ratings and compact author cards.
 */
export function Testimonials() {
  return (
    <Section id="testimonials">
      <SectionHeading
        eyebrow="Loved by builders"
        title="For people who would rather be shipping"
        description="Designers, developers, and founders use Appbuilder to get to a real website without the usual setup tax."
      />

      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {TESTIMONIALS.map(({ quote, name, role, initials }) => (
          <figure
            key={name}
            className="flex flex-col rounded-3xl border border-border/60 bg-card/40 p-6 backdrop-blur-sm"
          >
            <div className="flex gap-0.5 text-primary dark:text-red-400">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star key={index} className="size-3.5 fill-current" />
              ))}
            </div>
            <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
              &ldquo;{quote}&rdquo;
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3 border-t border-border/50 pt-5">
              <span className="flex size-9 items-center justify-center rounded-full border border-border/60 bg-background/70 text-xs font-medium">
                {initials}
              </span>
              <span>
                <span className="block text-sm font-medium">{name}</span>
                <span className="block text-xs text-muted-foreground">
                  {role}
                </span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
