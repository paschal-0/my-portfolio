"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/icon";
import { caseStudies } from "@/data/case-studies";

export function CaseStudiesList() {
  const [openSlug, setOpenSlug] = useState<string | null>(() => {
    if (typeof window === "undefined") return null;
    const hashSlug = window.location.hash.replace("#", "").trim();
    if (!hashSlug) return null;

    return caseStudies.some((study) => study.slug === hashSlug) ? hashSlug : null;
  });

  useEffect(() => {
    if (!openSlug) return;

    const el = document.getElementById(openSlug);
    if (!el) return;

    const timer = setTimeout(() => {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 120);

    return () => clearTimeout(timer);
  }, [openSlug]);

  function toggleCaseStudy(slug: string) {
    setOpenSlug((current) => (current === slug ? null : slug));
  }

  return (
    <div className="grid grid-cols-1 gap-8">
      {caseStudies.map((study, index) => {
        const isOpen = openSlug === study.slug;

        return (
          <article
            key={study.slug}
            id={study.slug}
            className="signature-card scroll-mt-28 overflow-hidden rounded-2xl border border-case-border-dark bg-case-surface-dark/60"
            data-reveal="up"
            style={{ transitionDelay: `${index * 95}ms` }}
          >
            <div className="grid grid-cols-1 gap-0 lg:grid-cols-12">
              <div
                className="relative h-56 bg-cover bg-center sm:h-64 lg:col-span-4 lg:h-full"
                style={{ backgroundImage: `url('${study.heroImage}')` }}
                role="img"
                aria-label={study.heroImageAlt}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-case-background-dark/90 to-transparent lg:bg-gradient-to-r" />
                <span className="absolute left-4 top-4 rounded border border-primary/30 bg-primary/20 px-2 py-1 text-[10px] font-bold uppercase tracking-widest text-primary">
                  {study.category}
                </span>
              </div>

              <div className="space-y-4 p-4 sm:p-6 lg:col-span-8">
                <h2 className="text-xl font-bold sm:text-2xl">{study.projectTitle}</h2>
                <p className="text-sm leading-relaxed text-slate-300">{study.problemStatement}</p>

                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => toggleCaseStudy(study.slug)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-bold text-background-dark transition-all hover:bg-primary-glow sm:w-auto"
                    aria-expanded={isOpen}
                    aria-controls={`${study.slug}-details`}
                  >
                    {isOpen ? "Hide Details" : "Read More"}
                    <Icon
                      name="arrow_forward"
                      className={`text-sm transition-transform ${isOpen ? "-rotate-90" : "rotate-90"}`}
                    />
                  </button>
                </div>

                {isOpen ? (
                  <div
                    id={`${study.slug}-details`}
                    className="mt-1 space-y-5 rounded-xl border border-case-border-dark bg-case-background-dark/60 p-4 sm:p-5"
                    data-reveal="zoom"
                    style={{ transitionDelay: "30ms" }}
                  >
                    <div>
                      <p className="mb-2 text-xs font-bold uppercase tracking-widest text-primary">Context</p>
                      <p className="text-sm leading-relaxed text-slate-300">{study.businessContext[0]}</p>
                    </div>

                    <div>
                      <p className="mb-2 text-xs font-bold uppercase tracking-widest text-primary">Approach</p>
                      <p className="text-sm leading-relaxed text-slate-300">{study.architectureOverview}</p>
                    </div>

                    <div>
                      <p className="mb-2 text-xs font-bold uppercase tracking-widest text-primary">Outcome</p>
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                        {study.impactMetrics.slice(0, 3).map((metric) => (
                          <div
                            key={`${study.slug}-${metric.label}`}
                            className="rounded-lg border border-case-border-dark bg-case-surface-dark/70 px-3 py-3"
                          >
                            <p className="text-lg font-bold text-primary">{metric.value}</p>
                            <p className="mt-1 text-[11px] uppercase tracking-wider text-slate-400">{metric.label}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="mb-2 text-xs font-bold uppercase tracking-widest text-primary">Key Decisions</p>
                      <ul className="space-y-2">
                        {study.keyDecisions.slice(0, 2).map((decision) => (
                          <li key={decision.title} className="flex items-start gap-2 text-sm text-slate-300">
                            <Icon name="check_circle" className="mt-0.5 text-primary" />
                            <span>{decision.title}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
