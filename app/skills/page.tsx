import type { Metadata } from "next";
import { ParallaxAtmosphere } from "@/components/motion/parallax-atmosphere";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { Icon } from "@/components/ui/icon";
import { skillCategories, skillsHighlights } from "@/data/skills";

export const metadata: Metadata = {
  title: "Skills & Technical Stack | Paschal Okafor",
  description:
    "Languages, frameworks, infrastructure, and architecture capabilities used to build scalable digital platforms."
};

export default function SkillsPage() {
  return (
    <div className="page-shell page-skills relative min-h-screen bg-case-background-dark text-slate-100">
      <ParallaxAtmosphere tone="skills" />
      <SiteHeader active="skills" />

      <main className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <section
          className="signature-card relative overflow-hidden rounded-3xl border border-case-border-dark bg-case-surface-dark/40 px-5 py-10 sm:px-8 sm:py-14"
          data-reveal="up"
        >
          <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-primary/10 blur-3xl" />

          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-primary">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              Technical Stack
            </span>

            <h1 className="mt-5 max-w-4xl text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-6xl">
              Skills, Languages, and Frameworks I Use to Build Production Systems
            </h1>

            <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-400 sm:text-lg">
              Systems-focused engineering across frontend, backend, cloud infrastructure, and Web3.
              This stack reflects the technologies I actively use to ship and scale real products.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {skillsHighlights.map((item, index) => (
                <div
                  key={item.label}
                  className="signature-card rounded-xl border border-case-border-dark bg-case-background-dark/70 px-4 py-4"
                  data-reveal="zoom"
                  style={{ transitionDelay: `${index * 80}ms` }}
                >
                  <p className="text-2xl font-black text-primary sm:text-3xl">{item.value}</p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {skillCategories.map((category, index) => (
            <article
              key={category.id}
              className="signature-card group rounded-2xl border border-case-border-dark bg-case-surface-dark/60 p-5 transition-all duration-300 hover:border-primary/40 hover:shadow-[0_0_20px_rgba(255,178,0,0.14)] sm:p-6"
              data-reveal="up"
              style={{ transitionDelay: `${index * 75}ms` }}
            >
              <div className="mb-5 flex items-start gap-3">
                <div className="rounded-xl border border-primary/20 bg-primary/10 p-2.5">
                  <Icon name={category.icon} className="text-xl text-primary" />
                </div>
                <div>
                  <h2 className="text-xl font-bold">{category.title}</h2>
                  <p className="mt-1 text-sm leading-relaxed text-slate-400">{category.description}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={`${category.id}-${skill.name}`}
                    className="rounded-full border border-case-border-dark bg-case-background-dark px-3 py-1.5 text-xs font-semibold text-slate-300"
                  >
                    {skill.name}
                    {skill.note ? <span className="ml-1 text-primary/85">- {skill.note}</span> : null}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

