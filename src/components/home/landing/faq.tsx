import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Section, SectionHeading } from "@/components/home/landing/section";

const FAQS = [
  {
    question: "Do I need to know how to code?",
    answer:
      "No. Describe the site you want in plain English and Appbuilder handles the structure, styling, and implementation. If you do write code, every file is open for you to inspect, edit, or export at any time.",
  },
  {
    question: "What can I build with Appbuilder?",
    answer:
      "Marketing sites, landing pages, portfolios, waitlists, dashboards, internal tools, and interactive prototypes — anything that fits a modern Next.js app. You get a working site, not a static picture of one.",
  },
  {
    question: "Who is Appbuilder for?",
    answer:
      "Founders and small teams who need a credible site fast, designers who want interactive concepts, developers who would rather skip the scaffolding, and agencies that need to ship more client work per month.",
  },
  {
    question: "Do I own what I build?",
    answer:
      "Yes. Projects live in your workspace, every file is visible, and you can take the code with you. Appbuilder is a faster way to build — not a place your work gets locked in.",
  },
  {
    question: "How is this different from a website template?",
    answer:
      "A template gives you a layout and asks you to bend it. Appbuilder generates the page around your content and keeps editing the real codebase as you request changes — so the result is specific to you and still easy to iterate.",
  },
  {
    question: "Can I keep improving a site after the first version?",
    answer:
      "Yes. Every build is saved as a version you can return to. Keep refining in chat, compare earlier iterations, or hand the project to a developer to extend in code.",
  },
];

/**
 * Frequently asked questions, built on the shared accordion primitive.
 */
export function Faq() {
  return (
    <Section id="faq">
      <SectionHeading
        eyebrow="FAQ"
        title="Questions, answered"
        description="Still curious? Start a free project — it's the fastest way to see what Appbuilder can do."
      />

      <Accordion
        type="single"
        collapsible
        defaultValue="faq-0"
        className="mx-auto mt-10 max-w-3xl border-border/60 bg-card/40 backdrop-blur-sm"
      >
        {FAQS.map((faq, index) => (
          <AccordionItem key={faq.question} value={`faq-${index}`}>
            <AccordionTrigger className="px-5 text-[15px]">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="px-5 text-sm leading-relaxed text-muted-foreground">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Section>
  );
}
