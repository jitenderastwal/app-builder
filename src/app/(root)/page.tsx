import { Show } from "@clerk/nextjs";
import { GlassNavbar } from "@/components/home/glass-navbar";
import { HomeBackground } from "@/components/home/home-background";
import { ProjectGrid } from "@/features/projects/components/project-grid";
import { Hero } from "@/components/home/landing/hero";
import { Product } from "@/components/home/landing/product";
import { Features } from "@/components/home/landing/features";
import { Showcase } from "@/components/home/landing/showcase";
import { HowItWorks } from "@/components/home/landing/how-it-works";
import { Audience } from "@/components/home/landing/audience";
import { Testimonials } from "@/components/home/landing/testimonials";
import { Pricing } from "@/components/home/landing/pricing";
import { Faq } from "@/components/home/landing/faq";
import { FinalCta } from "@/components/home/landing/final-cta";
import { LandingFooter } from "@/components/home/landing/footer";

/**
 * Public marketing home page.
 *
 * Explains what Appbuilder is and who it's for, then walks through the product with
 * a working prompt composer, feature breakdown, preview/code showcase, pricing,
 * and FAQ. Signed-in visitors also see their existing projects under the hero.
 */
export default function Home() {
  return (
    <div className="relative flex min-h-full flex-1 flex-col overflow-hidden">
      <HomeBackground />
      <GlassNavbar />
      <main className="flex flex-1 flex-col">
        <Hero />

        <Show when="signed-in">
          <div className="mx-auto w-full max-w-5xl px-6 empty:hidden">
            <ProjectGrid />
          </div>
        </Show>

        <Product />
        <Features />
        <Showcase />
        <HowItWorks />
        <Audience />
        <Testimonials />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <LandingFooter />
    </div>
  );
}
