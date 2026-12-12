"use client";

import { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Section, SectionHeading } from "@/components/home/landing/section";

type Billing = "monthly" | "yearly";

const PLANS = [
  {
    name: "Free",
    description: "For trying an idea",
    monthly: 0,
    yearly: 0,
    cta: "Start free",
    featured: false,
    features: [
      "3 active projects",
      "Standard build model",
      "Live preview and code view",
      "Starter templates",
      "Community support",
    ],
  },
  {
    name: "Max",
    description: "For solo builders shipping regularly",
    monthly: 24,
    yearly: 19,
    cta: "Get Max",
    featured: true,
    features: [
      "Unlimited projects",
      "Appbuilder Max — faster, smarter builds",
      "Priority build queue",
      "Advanced templates and sections",
      "Export and share anytime",
      "Email support",
    ],
  },
  {
    name: "Studio",
    description: "For teams and client work",
    monthly: 79,
    yearly: 63,
    cta: "Start with Studio",
    featured: false,
    features: [
      "Everything in Max",
      "5 team seats",
      "Shared team projects",
      "Client-ready handoff",
      "Priority support",
      "Consolidated billing",
    ],
  },
];

/**
 * Pricing section with a monthly / annual toggle and three plan cards.
 */
export function Pricing() {
  const [billing, setBilling] = useState<Billing>("monthly");

  return (
    <Section id="pricing">
      <SectionHeading
        eyebrow="Pricing"
        title="Start free. Upgrade when you're shipping."
        description="Every plan includes the live preview, the code, and the right to take it with you."
      />

      <div className="mt-7 flex flex-col items-center gap-2">
        <div className="inline-flex items-center rounded-full border border-border/60 bg-card/50 p-1 backdrop-blur-sm">
          {(["monthly", "yearly"] as const).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setBilling(option)}
              className={cn(
                "rounded-full px-4 py-1.5 text-xs font-medium transition-colors",
                billing === option
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {option === "monthly" ? "Monthly" : "Yearly"}
            </button>
          ))}
        </div>
        <p className="text-[11px] text-muted-foreground">
          Save 20% with yearly billing
        </p>
      </div>

      <div className="mt-10 grid items-start gap-4 lg:grid-cols-3">
        {PLANS.map((plan) => {
          const price = billing === "monthly" ? plan.monthly : plan.yearly;

          return (
            <div
              key={plan.name}
              className={cn(
                "relative flex flex-col rounded-3xl border p-6 backdrop-blur-sm",
                plan.featured
                  ? "border-primary/40 bg-card/70 shadow-xl ring-1 ring-primary/15 dark:border-red-400/30 dark:ring-red-400/10"
                  : "border-border/60 bg-card/40",
              )}
            >
              {plan.featured ? (
                <Badge className="absolute -top-3 left-1/2 h-6 -translate-x-1/2 rounded-full px-3 text-[10px] tracking-wide">
                  Most popular
                </Badge>
              ) : null}

              <div className="flex items-center justify-between">
                <h3 className="text-base font-medium tracking-tight">
                  {plan.name}
                </h3>
                {plan.featured ? (
                  <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-primary dark:text-red-400">
                    Appbuilder Max
                  </span>
                ) : null}
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                {plan.description}
              </p>

              <div className="mt-6 flex items-baseline gap-1.5">
                <span className="text-4xl font-semibold tracking-tight">
                  ${price}
                </span>
                <span className="text-xs text-muted-foreground">
                  {price === 0 ? "forever" : "/ month"}
                </span>
              </div>
              <p className="mt-1.5 h-4 text-[11px] text-muted-foreground">
                {price === 0
                  ? "No credit card required"
                  : billing === "yearly"
                    ? `Billed $${price * 12} yearly`
                    : "Billed monthly"}
              </p>

              <Button
                asChild
                variant={plan.featured ? "default" : "outline"}
                className="mt-6 w-full"
              >
                <Link href="/sign-in">{plan.cta}</Link>
              </Button>

              <ul className="mt-6 space-y-2.5 border-t border-border/50 pt-5">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm text-muted-foreground"
                  >
                    <Check className="mt-0.5 size-3.5 shrink-0 text-primary dark:text-red-400" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      <p className="mt-6 text-center text-[11px] text-muted-foreground">
        Prices in USD. Cancel anytime. Need something custom?{" "}
        <Link
          href="/sign-in"
          className="font-medium text-foreground underline underline-offset-4"
        >
          Talk to us about Studio
        </Link>
        .
      </p>
    </Section>
  );
}
