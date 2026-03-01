import Image from "next/image";
import Link from "next/link";
import { ParallaxAtmosphere } from "@/components/motion/parallax-atmosphere";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { featuredProjects, homeBrands, impactMetrics } from "@/data/home";

export default function Home() {
  const year = new Date().getFullYear();

  return (
    <div className="page-shell page-home relative">
      <ParallaxAtmosphere tone="home" />
      <SiteHeader active="home" />

      <main>
        <section className="relative flex min-h-[72vh] items-center overflow-hidden px-4 py-10 sm:px-6 sm:py-14 lg:min-h-[80vh] lg:py-0">
          <div className="absolute left-1/2 top-1/2 -z-10 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[90px] sm:h-[480px] sm:w-[480px] lg:h-[600px] lg:w-[600px] lg:blur-[120px]" />
          <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 sm:gap-12 lg:grid-cols-12">
            <div className="swipe-in-focus flex flex-col gap-8 lg:col-span-7" data-reveal="left">
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                </span>
                <span className="text-xs font-bold uppercase tracking-widest text-primary">
                  Available for Architecture Audits
                </span>
              </div>

              <h1 className="text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-7xl">
                I architect and build <span className="text-primary">scalable</span> digital platforms.
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg lg:text-xl">
                Specializing in high-performance systems architecture, fintech engines, and Web3
                infrastructure designed for global scale and mission-critical reliability.
              </p>

              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4" data-reveal="up" style={{ transitionDelay: "180ms" }}>
                <ButtonLink
                  href="/case-studies"
                  size="lg"
                  className="amber-glow amber-glow-hover flex w-full items-center justify-center gap-2 sm:w-auto"
                >
                  View Case Studies
                  <Icon name="arrow_forward" />
                </ButtonLink>
                <ButtonLink
                  href="/skills"
                  variant="secondary"
                  size="lg"
                  className="w-full justify-center sm:w-auto"
                >
                  Technical Stack
                </ButtonLink>
              </div>
            </div>

            <div className="fade-up relative lg:col-span-5" data-reveal="right" style={{ transitionDelay: "120ms" }}>
              <div className="amber-glow signature-card relative mx-auto aspect-square max-w-[420px] overflow-hidden rounded-3xl border border-white/5 bg-surface-dark p-4 lg:max-w-none">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />
                <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-2xl border border-white/5 bg-background-dark">
                  <Image
                    src="/hero.jpeg"
                    alt="Paschal Okafor portrait"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background-dark/60 to-transparent" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-white/5 bg-surface-dark/50 py-10 sm:py-12" data-reveal="up">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="mb-8 text-center text-[10px] font-bold uppercase tracking-[0.26em] text-slate-500 sm:mb-10 sm:text-xs sm:tracking-[0.3em]">
              Powering systems for industry leaders
            </p>
            <div className="brand-marquee">
              <div className="brand-marquee-track">
                {homeBrands.map((brand) => (
                  <span
                    key={`brand-a-${brand}`}
                    className="brand-marquee-item text-base font-bold tracking-tight first:font-black first:italic last:italic sm:text-xl lg:text-2xl"
                  >
                    {brand}
                  </span>
                ))}
              </div>
              <div className="brand-marquee-track" aria-hidden>
                {homeBrands.map((brand) => (
                  <span
                    key={`brand-b-${brand}`}
                    className="brand-marquee-item text-base font-bold tracking-tight first:font-black first:italic last:italic sm:text-xl lg:text-2xl"
                  >
                    {brand}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 flex flex-col justify-between gap-6 sm:mb-16 md:flex-row md:items-end">
              <div className="max-w-2xl" data-reveal="up">
                <h2 className="mb-4 text-3xl font-bold sm:text-4xl">Featured Engineering</h2>
                <p className="text-base text-slate-400 sm:text-lg">
                  Detailed breakdowns of architecture decisions, scaling challenges, and technical
                  outcomes.
                </p>
              </div>
              <Link className="flex items-center gap-2 font-bold text-primary hover:underline" href="/projects" data-reveal="left" style={{ transitionDelay: "130ms" }}>
                Explore Archive
                <Icon name="north_east" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-12">
              {featuredProjects.map((project, index) => (
                <div
                  key={project.title}
                  data-reveal={project.reverse ? "right" : "left"}
                  style={{ transitionDelay: `${index * 140}ms` }}
                  className={`group grid grid-cols-1 items-stretch gap-6 sm:gap-8 lg:grid-cols-12 ${
                    project.reverse ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  <div
                    className={`signature-card relative h-[240px] overflow-hidden rounded-3xl border border-white/5 bg-surface-dark aspect-video sm:h-[320px] lg:h-[400px] lg:aspect-auto ${
                      project.reverse ? "lg:order-2 lg:col-span-7" : "lg:col-span-7"
                    }`}
                  >
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                      style={{ backgroundImage: `url('${project.imageUrl}')` }}
                      aria-label={`${project.title} preview`}
                      role="img"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent" />
                  </div>

                  <div
                    className={`flex flex-col justify-center gap-6 ${
                      project.reverse ? "lg:order-1 lg:col-span-5" : "lg:col-span-5"
                    }`}
                  >
                    <div className="flex gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <h3 className="text-2xl font-bold sm:text-3xl">{project.title}</h3>
                    <p className="leading-relaxed text-slate-400">{project.description}</p>

                    <div className="mt-4 flex flex-wrap gap-3">
                      <Link
                        href={`/case-studies#${project.caseStudySlug}`}
                        className="amber-glow-hover min-w-[120px] flex-1 rounded-xl bg-primary py-3 text-center text-sm font-bold text-background-dark transition-all"
                      >
                        Case Study
                      </Link>
                      <Link
                        href={project.liveUrl ?? "/projects"}
                        className="flex min-w-[120px] flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 py-3 text-sm font-bold transition-all hover:bg-white/10"
                      >
                        <Icon name="open_in_new" className="text-sm" />
                        Live
                      </Link>
                      <Link
                        href={project.githubUrl ?? "https://github.com/paschal-0"}
                        target="_blank"
                        rel="noreferrer"
                        className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 transition-all hover:bg-white/10"
                      >
                        <Icon name="code" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-surface-dark/30 px-4 py-16 sm:px-6 sm:py-20 lg:py-24" data-reveal="up">
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-1 items-center gap-12 sm:gap-16 lg:grid-cols-2 lg:gap-20">
              <div data-reveal="left">
                <h2 className="mb-8 text-4xl font-bold italic text-primary">Philosophy</h2>
                <h3 className="mb-8 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
                  Architecture is the foundation of product speed.
                </h3>
                <p className="mb-6 text-base leading-relaxed text-slate-400 sm:text-lg">
                  I believe that technical debt is a tool to be managed, not avoided. Core
                  infrastructure must be immutable and resilient. My approach prioritizes
                  observability, developer experience, and modularity.
                </p>

                <ul className="space-y-4">
                  <li className="flex items-start gap-4">
                    <Icon name="check_circle" className="mt-1 text-primary" />
                    <div>
                      <span className="block font-bold">Reliability First</span>
                      <span className="text-slate-500">
                        Systems that self-heal and alert before they fail.
                      </span>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <Icon name="check_circle" className="mt-1 text-primary" />
                    <div>
                      <span className="block font-bold">Performance as a Feature</span>
                      <span className="text-slate-500">
                        Optimization at the compiler and network layer.
                      </span>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="grid grid-cols-2 gap-4" data-reveal="right">
                <div className="signature-card flex aspect-square flex-col justify-end gap-2 rounded-2xl border border-primary/10 bg-primary/5 p-5 sm:p-8">
                  <Icon name="hub" className="text-4xl text-primary" />
                  <span className="text-xl font-bold">Distributed</span>
                </div>
                <div className="signature-card flex aspect-square flex-col justify-end gap-2 rounded-2xl border border-white/10 bg-white/5 p-5 sm:mt-8 sm:p-8">
                  <Icon name="security" className="text-4xl text-slate-400" />
                  <span className="text-xl font-bold">Hardened</span>
                </div>
                <div className="signature-card flex aspect-square flex-col justify-end gap-2 rounded-2xl border border-white/10 bg-white/5 p-5 sm:-mt-8 sm:p-8">
                  <Icon name="speed" className="text-4xl text-slate-400" />
                  <span className="text-xl font-bold">Optimized</span>
                </div>
                <div className="signature-card flex aspect-square flex-col justify-end gap-2 rounded-2xl border border-primary/20 bg-primary/10 p-5 sm:p-8">
                  <Icon name="monitoring" className="text-4xl text-primary" />
                  <span className="text-xl font-bold">Observable</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {impactMetrics.map((metric, index) => (
                <div
                  key={metric.label}
                  data-reveal="up"
                  style={{ transitionDelay: `${index * 90}ms` }}
                  className={`signature-card rounded-3xl border border-white/5 bg-surface-dark p-8 ${
                    metric.highlighted ? "amber-glow" : ""
                  }`}
                >
                  <span
                    className={`mb-4 block text-4xl font-black sm:text-5xl ${
                      metric.highlighted ? "text-primary" : "text-white"
                    }`}
                  >
                    {metric.value}
                  </span>
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
                    {metric.label}
                  </span>
                  <p className="mt-4 text-sm text-slate-500">{metric.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-white/5 px-4 py-16 sm:px-6 sm:py-20 lg:py-24" data-reveal="up">
          <div className="mx-auto flex max-w-7xl flex-col items-center text-center">
            <div className="mb-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/20">
              <Icon name="rocket_launch" className="text-3xl text-primary" />
            </div>
            <h2 className="mb-6 text-3xl font-bold sm:text-4xl lg:text-5xl">Ready to scale your vision?</h2>
            <p className="mb-12 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg lg:text-xl">
              Currently accepting select projects for {year}. Let&apos;s discuss your system requirements
              and build something robust.
            </p>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:gap-4">
              <ButtonLink
                href="/contact"
                size="lg"
                className="amber-glow amber-glow-hover w-full justify-center sm:w-auto"
              >
                Schedule a Call
              </ButtonLink>
              <a
                href="mailto:paschalokafor450@gmail.com"
                className="rounded-xl border border-white/10 bg-white/5 px-10 py-4 text-center text-lg font-bold transition-all hover:bg-white/10"
              >
                Email Me
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
