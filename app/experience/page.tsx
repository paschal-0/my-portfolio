import type { Metadata } from "next";
import Image from "next/image";
import { ParallaxAtmosphere } from "@/components/motion/parallax-atmosphere";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { architectureCapabilities } from "@/data/architecture";

export const metadata: Metadata = {
  title: "Experience | Paschal Okafor"
};

const experienceHighlights = [
  { label: "Years Building Products", value: "8+" },
  { label: "Production Systems Shipped", value: "12+" },
  { label: "Core Product Domains", value: "5" },
  { label: "Primary Focus", value: "Scale & Reliability" }
] as const;

const milestones = [
  {
    yearRange: "2023 - Present",
    title: "Technical Founder",
    company: "Navilynx, Modulynx, Petra Stream",
    summary:
      "Leading product architecture and delivery across fleet SaaS, procurement workflow systems, and streaming infrastructure. Focused on multi-tenant design, real-time tracking, and scalable deployment pipelines.",
    impact: "Multi-product execution across logistics, procurement, and streaming stacks.",
    icon: "rocket_launch"
  },
  {
    yearRange: "2021 - 2023",
    title: "Senior Product Engineer",
    company: "Cross-Domain Platforms",
    summary:
      "Built backend and frontend systems across fintech, social applications, and digital communities. Delivered API foundations, event-driven services, and product-grade user experiences under production constraints.",
    impact: "Expanded cross-platform reliability while reducing release friction for new features.",
    icon: "hub"
  },
  {
    yearRange: "2018 - 2021",
    title: "Engineering Lead",
    company: "Fintech & Infrastructure Teams",
    summary:
      "Owned architecture decisions for high-throughput payment flows and critical data systems. Improved reliability, reduced latency, and established operational standards for delivery and observability.",
    impact: "Established engineering standards for scale, resilience, and measurable system quality.",
    icon: "payments"
  }
] as const;

export default function ExperiencePage() {
  return (
    <div className="page-shell page-experience relative flex min-h-screen w-full flex-col bg-case-background-dark text-slate-100">
      <ParallaxAtmosphere tone="architecture" />
      <SiteHeader active="experience" />

      <main className="mx-auto w-full max-w-7xl space-y-20 px-4 py-10 sm:px-6 sm:py-16 lg:space-y-32">
        <section className="grid grid-cols-1 items-center gap-8 sm:gap-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7" data-reveal="left">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-primary">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              Product Engineering Experience
            </div>

            <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-7xl">
              Experience Building <span className="italic text-primary">Scalable</span> Digital Products.
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg lg:text-xl">
              I build production systems end-to-end, from backend architecture and infrastructure to
              product-facing experiences. My work spans fintech, logistics, streaming, Web3, and
              community platforms with a strong focus on maintainability and performance.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:gap-4" data-reveal="up" style={{ transitionDelay: "120ms" }}>
              <ButtonLink
                href="/projects"
                size="lg"
                className="flex items-center justify-center gap-2"
              >
                View Projects
                <Icon name="arrow_forward" className="text-sm" />
              </ButtonLink>
              <ButtonLink
                href="/contact"
                variant="secondary"
                size="lg"
                className="flex items-center justify-center gap-2 border-case-border-dark bg-case-surface-dark hover:border-primary/50"
              >
                Contact Me
                <Icon name="arrow_forward" className="text-sm" />
              </ButtonLink>
            </div>
          </div>

          <div className="relative lg:col-span-5" data-reveal="right">
            <div className="amber-glow signature-card group relative mx-auto aspect-square max-w-[420px] overflow-hidden rounded-3xl border border-case-border-dark lg:max-w-none">
              <div className="absolute inset-0 z-10 bg-gradient-to-tr from-primary/20 to-transparent opacity-60" />
              <Image
                src="/hero.jpeg"
                alt="Paschal Okafor portrait"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="h-full w-full object-cover grayscale transition-all duration-700 hover:grayscale-0"
              />
              <div className="absolute bottom-6 left-6 z-20">
                <div className="rounded-xl border border-case-border-dark bg-case-background-dark/90 p-4 backdrop-blur-md">
                  <p className="mb-1 text-xs uppercase tracking-tighter text-slate-500">Open To</p>
                  <p className="text-sm font-bold">Senior Engineering &amp; Founding Engineer Roles</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-8" data-reveal="up">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tight">Experience Snapshot</h2>
            <p className="text-slate-400">
              Key indicators of product, platform, and delivery scope.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {experienceHighlights.map((item, index) => (
              <div
                key={item.label}
                className="signature-card rounded-2xl border border-case-border-dark bg-case-surface-dark/70 p-5"
                data-reveal="up"
                style={{ transitionDelay: `${index * 70}ms` }}
              >
                <p className="text-3xl font-black text-primary">{item.value}</p>
                <p className="mt-2 text-xs font-bold uppercase tracking-widest text-slate-400">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-12" data-reveal="up">
          <div className="space-y-4 text-center md:text-left">
            <h2 className="text-3xl font-bold tracking-tight">Experience Journey</h2>
            <p className="mx-auto max-w-3xl text-slate-400 md:mx-0">
              A scrollytelling view of how my responsibilities evolved from engineering execution
              into product ownership and platform strategy.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:hidden">
            {milestones.map((milestone, index) => (
              <article
                key={milestone.yearRange}
                className="signature-card rounded-2xl border border-case-border-dark bg-case-surface-dark/75 p-5"
                data-reveal="up"
                style={{ transitionDelay: `${index * 90}ms` }}
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-500">{milestone.yearRange}</span>
                  <Icon name={milestone.icon} className="text-primary" />
                </div>
                <h3 className="text-xl font-bold">{milestone.title}</h3>
                <p className="text-sm font-medium text-primary">{milestone.company}</p>
                <p className="mt-3 text-sm text-slate-400">{milestone.summary}</p>
                <p className="mt-3 border-t border-case-border-dark pt-3 text-xs text-slate-300">
                  {milestone.impact}
                </p>
              </article>
            ))}
          </div>

          <div className="hidden grid-cols-12 gap-10 md:grid">
            <aside className="col-span-4 lg:col-span-4">
              <div className="signature-card sticky top-28 space-y-6 rounded-2xl border border-case-border-dark bg-case-surface-dark/75 p-6" data-reveal="left">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-primary">Career Lens</p>
                  <h3 className="mt-2 text-2xl font-bold">From Builder to Product Systems Leader</h3>
                </div>
                <p className="text-sm leading-relaxed text-slate-400">
                  I combine architecture depth with product thinking. The goal in each role has been
                  the same: ship reliable systems that improve business velocity and user outcomes.
                </p>
                <div className="space-y-3">
                  {milestones.map((milestone) => (
                    <div key={`nav-${milestone.yearRange}`} className="rounded-lg border border-case-border-dark bg-case-background-dark/70 px-3 py-2">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">{milestone.yearRange}</p>
                      <p className="text-sm font-semibold text-slate-200">{milestone.title}</p>
                    </div>
                  ))}
                </div>
              </div>
            </aside>

            <div className="relative col-span-8 space-y-8 lg:col-span-8">
              <div className="absolute left-6 top-2 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-transparent via-primary/60 to-transparent" />
              {milestones.map((milestone, index) => (
                <article
                  key={`${milestone.yearRange}-${milestone.title}`}
                  className="signature-card relative rounded-2xl border border-case-border-dark bg-case-surface-dark/80 p-6 pl-14"
                  data-reveal="right"
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="absolute left-2.5 top-7 flex size-7 items-center justify-center rounded-full border border-primary/40 bg-case-background-dark text-primary">
                    <Icon name={milestone.icon} className="text-sm" />
                  </div>
                  <div className="mb-3 flex items-center justify-between gap-4">
                    <span className="text-xs font-bold uppercase tracking-widest text-slate-500">{milestone.yearRange}</span>
                    <span className="rounded-full border border-primary/25 bg-primary/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">
                      Experience
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold">{milestone.title}</h3>
                  <p className="mt-1 text-sm font-medium text-primary">{milestone.company}</p>
                  <p className="mt-4 leading-relaxed text-slate-300">{milestone.summary}</p>
                  <p className="mt-4 border-t border-case-border-dark pt-4 text-sm text-slate-400">
                    {milestone.impact}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="philosophy" className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-12">
          <div className="signature-card group relative space-y-6 overflow-hidden rounded-3xl border border-case-border-dark bg-case-surface-dark p-6 sm:p-8 lg:p-10" data-reveal="left">
            <div className="absolute -right-8 -top-8 size-40 rounded-full bg-primary/5 blur-3xl transition-all group-hover:bg-primary/10" />
            <Icon name="psychology" className="text-4xl text-primary" />
            <h3 className="text-2xl font-bold">How I Execute</h3>
            <p className="leading-relaxed text-slate-400">
              I approach delivery with product context first, then architecture depth. I align
              implementation choices with business outcomes and keep systems understandable for teams
              that will maintain them long after launch.
            </p>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-sm text-slate-300">
                <span className="size-1.5 rounded-full bg-primary" />
                Ship in iterations without losing long-term system quality
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-300">
                <span className="size-1.5 rounded-full bg-primary" />
                Design ownership boundaries before feature expansion
              </li>
            </ul>
          </div>

          <div className="signature-card group relative space-y-6 overflow-hidden rounded-3xl border border-case-border-dark bg-case-surface-dark p-6 sm:p-8 lg:p-10" data-reveal="right">
            <div className="absolute -right-8 -top-8 size-40 rounded-full bg-primary/5 blur-3xl transition-all group-hover:bg-primary/10" />
            <Icon name="hub" className="text-4xl text-primary" />
            <h3 className="text-2xl font-bold">Leadership Principles</h3>
            <p className="leading-relaxed text-slate-400">
              My leadership style balances technical rigor and delivery velocity. I focus on clear
              interfaces, measurable goals, and communication patterns that help teams move faster
              with less rework.
            </p>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-sm text-slate-300">
                <span className="size-1.5 rounded-full bg-primary" />
                Transparent decision-making with explicit tradeoffs
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-300">
                <span className="size-1.5 rounded-full bg-primary" />
                Reliability, observability, and DX as first-class requirements
              </li>
            </ul>
          </div>
        </section>

        <section className="space-y-12">
          <h2 className="text-center text-3xl font-bold" data-reveal="up">Strengths I Bring to Teams</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {architectureCapabilities.map((capability, index) => (
              <div
                key={capability.title}
                className="signature-card group flex flex-col items-center rounded-2xl border border-case-border-dark bg-case-surface-dark/50 p-6 text-center transition-all hover:border-primary/40 sm:p-8"
                data-reveal="up"
                style={{ transitionDelay: `${index * 70}ms` }}
              >
                <div className="mb-6 flex size-16 items-center justify-center rounded-xl bg-case-background-dark transition-transform group-hover:scale-110">
                  <Icon name={capability.icon} className="text-3xl text-primary" />
                </div>
                <h4 className="mb-2 text-lg font-bold">{capability.title}</h4>
                <p className="text-sm text-slate-400">{capability.description}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
