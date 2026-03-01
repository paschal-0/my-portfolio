import type { Metadata } from "next";
import { ParallaxAtmosphere } from "@/components/motion/parallax-atmosphere";
import { ProjectsShowcase } from "@/components/projects/projects-showcase";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

export const metadata: Metadata = {
  title: "Projects Grid & Filters - Paschal Okafor"
};

export default function ProjectsPage() {
  return (
    <div className="page-shell page-projects relative min-h-screen bg-background-dark text-slate-100">
      <ParallaxAtmosphere tone="projects" />
      <SiteHeader active="projects" />

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="mb-12" data-reveal="up">
          <h2 className="mb-4 text-4xl font-black uppercase tracking-tighter text-slate-100 sm:text-5xl md:text-6xl">
            Engineered <span className="text-primary">Solutions</span>
          </h2>
          <p className="max-w-2xl text-base font-light text-slate-400 sm:text-lg">
            A showcase of systems architecture, distributed infrastructures, and high-performance
            product engineering.
          </p>
        </div>

        <div className="mb-12 flex flex-col gap-6" data-reveal="up" style={{ transitionDelay: "80ms" }}>
          <ProjectsShowcase />
        </div>

        <div className="mt-20 flex justify-center" data-reveal="up">
          <ButtonLink
            href="/contact"
            variant="secondary"
            size="lg"
            className="group flex items-center gap-3 border-border-dark bg-surface-dark-alt hover:border-primary/50 hover:bg-primary/10"
          >
            <span>Start a Project</span>
            <Icon name="arrow_forward" className="transition-transform group-hover:translate-x-1" />
          </ButtonLink>
        </div>
      </main>

      <SiteFooter showAvailability />
    </div>
  );
}
