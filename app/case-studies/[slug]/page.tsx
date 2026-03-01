import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ParallaxAtmosphere } from "@/components/motion/parallax-atmosphere";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { caseStudies, getCaseStudyBySlug, getProjectByCaseStudySlug } from "@/data/case-studies";

type CaseStudyPageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export function generateMetadata({ params }: CaseStudyPageProps): Metadata {
  const study = getCaseStudyBySlug(params.slug);

  if (!study) {
    return {
      title: "Case Study Not Found | Paschal Okafor"
    };
  }

  return {
    title: `${study.projectTitle} Case Study | Paschal Okafor`,
    description: study.problemStatement
  };
}

export default function CaseStudyPage({ params }: CaseStudyPageProps) {
  const study = getCaseStudyBySlug(params.slug);

  if (!study) {
    notFound();
  }

  const nextStudy = getCaseStudyBySlug(study.nextSlug);
  const project = getProjectByCaseStudySlug(study.slug);
  const isLiveExternal = Boolean(project?.liveUrl?.startsWith("http"));
  const isGithubExternal = Boolean(project?.githubUrl?.startsWith("http"));

  return (
    <div className="page-shell page-case-study-detail relative bg-case-background-dark text-slate-100 antialiased selection:bg-primary selection:text-background-dark">
      <ParallaxAtmosphere tone="case-studies" />
      <SiteHeader active="case-studies" />

      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-12">
        <section className="signature-card relative mb-12 overflow-hidden rounded-xl border border-case-border-dark sm:mb-16" data-reveal="up">
          <div
            className="relative h-[340px] w-full bg-cover bg-center sm:h-[420px] lg:h-[500px]"
            style={{ backgroundImage: `url('${study.heroImage}')` }}
            role="img"
            aria-label={study.heroImageAlt}
          >
            <div className="absolute inset-0 z-0 bg-gradient-to-t from-case-background-dark via-black/40 to-transparent opacity-85" />
            <div className="absolute inset-0 z-10 flex flex-col justify-end p-4 sm:p-8 md:p-12">
              <div className="max-w-3xl">
                <span className="mb-4 inline-block rounded-full border border-primary/30 bg-primary/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
                  {study.heroBadge}
                </span>
                <h1 className="mb-4 text-3xl font-bold leading-[1.1] sm:text-4xl md:mb-6 md:text-6xl">{study.heroTitle}</h1>
                <div className="rounded-r-lg border-l-4 border-primary bg-case-surface-dark/90 p-4 backdrop-blur-sm sm:p-6">
                  <p className="mb-2 text-xs font-bold uppercase tracking-widest text-primary">
                    Problem Statement
                  </p>
                  <p className="text-base font-medium italic leading-relaxed sm:text-lg md:text-xl">
                    &quot;{study.problemStatement}&quot;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 gap-8 sm:gap-12 lg:grid-cols-12">
          <aside className="order-2 space-y-8 lg:order-1 lg:col-span-4">
            <div className="signature-card rounded-xl border border-case-border-dark bg-case-surface-dark p-6" data-reveal="left">
              <h3 className="mb-6 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary">
                <Icon name="analytics" className="text-sm" />
                Project Impact
              </h3>
              <div className="space-y-6">
                {study.impactMetrics.map((metric) => (
                  <div key={metric.label}>
                    <p className="mb-1 text-sm text-slate-400">{metric.label}</p>
                    <p className="text-3xl font-bold text-primary">{metric.value}</p>
                    {typeof metric.progress === "number" ? (
                      <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-case-border-dark">
                        <div className="h-full bg-primary" style={{ width: `${metric.progress}%` }} />
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>

            <div className="signature-card rounded-xl border border-case-border-dark bg-case-surface-dark p-6" data-reveal="left" style={{ transitionDelay: "120ms" }}>
              <h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-primary">Core Stack</h3>
              <div className="flex flex-wrap gap-2">
                {study.coreStack.map((item) => (
                  <span
                    key={item}
                    className="rounded border border-case-border-dark bg-case-background-dark px-3 py-1 font-mono text-xs text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {project?.liveUrl || project?.githubUrl ? (
              <div className="signature-card rounded-xl border border-case-border-dark bg-case-surface-dark p-6" data-reveal="left" style={{ transitionDelay: "200ms" }}>
                <h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-primary">Project Links</h3>
                <div className="flex flex-wrap gap-3">
                  {project.liveUrl ? (
                    <Link
                      href={project.liveUrl}
                      target={isLiveExternal ? "_blank" : undefined}
                      rel={isLiveExternal ? "noreferrer" : undefined}
                      className="flex items-center gap-2 rounded-lg border border-case-border-dark bg-case-background-dark px-4 py-2 text-sm font-bold transition-all hover:border-primary/50"
                    >
                      Live
                      <Icon name="open_in_new" className="text-sm" />
                    </Link>
                  ) : null}
                  {project.githubUrl ? (
                    <Link
                      href={project.githubUrl}
                      target={isGithubExternal ? "_blank" : undefined}
                      rel={isGithubExternal ? "noreferrer" : undefined}
                      className="flex items-center gap-2 rounded-lg border border-case-border-dark bg-case-background-dark px-4 py-2 text-sm font-bold transition-all hover:border-primary/50"
                    >
                      Source
                      <Icon name="code" className="text-sm" />
                    </Link>
                  ) : null}
                </div>
              </div>
            ) : null}
          </aside>

          <article className="order-1 space-y-12 lg:order-2 lg:col-span-8">
            <section data-reveal="right">
              <h2 className="mb-4 flex items-center gap-3 text-xl font-bold sm:text-2xl">
                <Icon name="business_center" className="text-primary" />
                Business Context
              </h2>
              {study.businessContext.map((paragraph) => (
                <p key={paragraph} className="mb-4 leading-relaxed text-slate-300">
                  {paragraph}
                </p>
              ))}
            </section>

            <section data-reveal="right" style={{ transitionDelay: "90ms" }}>
              <h2 className="mb-6 flex items-center gap-3 text-xl font-bold sm:text-2xl">
                <Icon name="schema" className="text-primary" />
                Architecture Overview
              </h2>

              <div className="signature-card group overflow-hidden rounded-xl border border-case-border-dark bg-case-surface-dark p-4">
                <div
                  className="relative aspect-video rounded border border-case-border-dark bg-cover bg-center"
                  style={{ backgroundImage: `url('${study.architectureDiagramImage}')` }}
                  role="img"
                  aria-label={study.architectureDiagramAlt}
                >
                  <div className="absolute inset-0 bg-case-background-dark/65" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <Icon name="account_tree" className="mb-2 text-5xl text-primary" />
                      <p className="font-mono text-sm uppercase tracking-widest text-primary/80">
                        Interactive Diagram
                      </p>
                    </div>
                  </div>
                </div>
                <p className="mt-3 leading-relaxed text-slate-300">{study.architectureOverview}</p>
                <p className="mt-2 px-1 font-mono text-xs uppercase italic text-slate-500">
                  {study.architectureFigure}
                </p>
              </div>
            </section>

            <section data-reveal="right" style={{ transitionDelay: "160ms" }}>
              <h2 className="mb-4 flex items-center gap-3 text-xl font-bold sm:text-2xl">
                <Icon name="code_blocks" className="text-primary" />
                Key Decisions
              </h2>
              <div className="space-y-4">
                {study.keyDecisions.map((decision) => (
                  <div
                    key={decision.title}
                    className="rounded-lg border border-case-border-dark bg-case-surface-dark/40 p-5"
                  >
                    <h4 className="mb-2 font-mono font-bold text-primary">{decision.title}</h4>
                    <p className="text-sm text-slate-400">{decision.description}</p>
                  </div>
                ))}
              </div>
            </section>

            <section data-reveal="right" style={{ transitionDelay: "220ms" }}>
              <h2 className="mb-4 flex items-center gap-3 text-xl font-bold sm:text-2xl">
                <Icon name="warning" className="text-primary" />
                Challenges &amp; Tradeoffs
              </h2>
              <div className="ml-2 space-y-6 border-l-2 border-case-border-dark pl-5 sm:ml-3 sm:pl-8">
                {study.challenges.map((challenge) => (
                  <div key={challenge.title} className="relative">
                    <div
                      className={`absolute -left-[29px] top-0 size-4 rounded-full border-4 border-case-background-dark sm:-left-[41px] ${
                        challenge.critical ? "bg-primary" : "bg-case-border-dark"
                      }`}
                    />
                    <h4 className="mb-2 font-bold">{challenge.title}</h4>
                    <p className="text-sm text-slate-400">{challenge.description}</p>
                  </div>
                ))}
              </div>
            </section>

            <section data-reveal="right" style={{ transitionDelay: "260ms" }}>
              <h2 className="mb-4 flex items-center gap-3 text-xl font-bold sm:text-2xl">
                <Icon name="lightbulb" className="text-primary" />
                Lessons Learned
              </h2>
              <ul className="space-y-4">
                {study.lessons.map((lesson) => (
                  <li key={lesson} className="flex gap-4">
                    <Icon name="check_circle" className="text-primary" />
                    <span className="text-slate-300">{lesson}</span>
                  </li>
                ))}
              </ul>
            </section>
          </article>
        </div>

        {nextStudy ? (
          <section className="mt-16 border-t border-case-border-dark pt-10 sm:mt-24 sm:pt-12" data-reveal="up">
            <div className="signature-card flex flex-col items-center justify-between gap-6 rounded-2xl border border-case-border-dark bg-case-surface-dark p-5 sm:gap-8 sm:p-8 md:flex-row">
              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-widest text-primary">Up Next</p>
                <h3 className="text-xl font-bold sm:text-2xl">{nextStudy.projectTitle}</h3>
              </div>
              <ButtonLink
                href={`/case-studies/${nextStudy.slug}`}
                size="lg"
                className="group flex items-center gap-3 hover:shadow-[0_0_30px_rgba(255,178,0,0.3)]"
              >
                Next Case Study
                <Icon name="arrow_forward" className="transition-transform group-hover:translate-x-1" />
              </ButtonLink>
            </div>
          </section>
        ) : null}
      </main>

      <SiteFooter />
    </div>
  );
}
