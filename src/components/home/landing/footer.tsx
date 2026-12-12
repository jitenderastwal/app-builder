import Link from "next/link";
import { AppbuilderLogo } from "@/components/brand/appbuilder-logo";
import { Button } from "@/components/ui/button";

const FOOTER_COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "How it works", href: "#how-it-works" },
      { label: "Pricing", href: "#pricing" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    title: "Use cases",
    links: [
      { label: "Founders & startups", href: "#audience" },
      { label: "Designers", href: "#audience" },
      { label: "Agencies & freelancers", href: "#audience" },
      { label: "Developers", href: "#audience" },
    ],
  },
  {
    title: "Get started",
    links: [
      { label: "Start building", href: "/sign-in" },
      { label: "Sign in", href: "/sign-in" },
      { label: "Try a prompt", href: "/#build" },
      { label: "Starter templates", href: "/#build" },
    ],
  },
];

/**
 * Marketing footer: brand statement, section links, and account actions.
 */
export function LandingFooter() {
  return (
    <footer className="relative border-t border-border/60 bg-background/40 backdrop-blur-sm">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div className="max-w-xs">
          <Link href="/" className="inline-flex items-center" aria-label="Appbuilder home">
            <AppbuilderLogo />
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            The AI website builder for people who ship. Describe your site once
            and get a live, responsive build with code you can keep.
          </p>
          <Button asChild size="sm" className="mt-5 rounded-full">
            <Link href="/sign-in">Start building</Link>
          </Button>
        </div>

        {FOOTER_COLUMNS.map((column) => (
          <div key={column.title}>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground/70">
              {column.title}
            </p>
            <ul className="mt-4 space-y-2.5">
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 border-t border-border/40 px-6 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Appbuilder. All rights reserved.</p>
        <p>Made for people who ship.</p>
      </div>
    </footer>
  );
}
