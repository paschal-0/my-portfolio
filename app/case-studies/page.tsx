import type { Metadata } from "next";
import { CaseStudiesList } from "@/components/case-studies/case-studies-list";
import { ParallaxAtmosphere } from "@/components/motion/parallax-atmosphere";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";

export const metadata: Metadata = {
  title: "Case Studies | Paschal Okafor",
  description: "Architecture decisions, technical tradeoffs, and measurable outcomes across production systems."
};

export default function CaseStudiesPage() {
  return (
    <div className="page-shell page-case-studies relative min-h-screen bg-case-background-dark text-slate-100">
      <ParallaxAtmosphere tone="case-studies" />
      <SiteHeader active="case-studies" />

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="mb-12 max-w-3xl" data-reveal="up">
          <h1 className="mb-4 text-4xl font-black uppercase tracking-tighter sm:text-5xl md:text-6xl">
            Engineering <span className="text-primary">Case Studies</span>
          </h1>
          <p className="text-base text-slate-400 sm:text-lg">
            Structured breakdowns of architecture decisions, scaling constraints, and business outcomes
            across fintech, infrastructure, streaming, and product systems.
          </p>
        </div>

        <div data-reveal="up" style={{ transitionDelay: "100ms" }}>
          <CaseStudiesList />
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
