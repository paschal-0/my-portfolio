import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import type { ProjectItem } from "@/data/projects";

type ProjectCardLayout = "default" | "hero" | "compact";

type ProjectCardProps = {
  project: ProjectItem;
  delay?: number;
  className?: string;
  layout?: ProjectCardLayout;
};

const categorySkinMap: Record<
  string,
  {
    overlay: string;
    categoryChip: string;
    statusChip: string;
    tag: string;
    panel: string;
  }
> = {
  Fintech: {
    overlay: "from-emerald-400/20 via-emerald-300/5 to-transparent",
    categoryChip: "border-emerald-300/50 bg-emerald-400/15 text-emerald-200",
    statusChip: "border-emerald-200/40 bg-emerald-300/10 text-emerald-100",
    tag: "border-emerald-300/20 text-emerald-100/90",
    panel: "hover:border-emerald-300/45"
  },
  Logistics: {
    overlay: "from-cyan-400/20 via-sky-300/5 to-transparent",
    categoryChip: "border-cyan-300/50 bg-cyan-400/15 text-cyan-100",
    statusChip: "border-cyan-200/40 bg-cyan-300/10 text-cyan-100",
    tag: "border-cyan-300/20 text-cyan-100/90",
    panel: "hover:border-cyan-300/45"
  },
  Streaming: {
    overlay: "from-fuchsia-400/20 via-violet-300/5 to-transparent",
    categoryChip: "border-fuchsia-300/50 bg-fuchsia-400/15 text-fuchsia-100",
    statusChip: "border-violet-200/40 bg-violet-300/10 text-violet-100",
    tag: "border-fuchsia-300/20 text-fuchsia-100/90",
    panel: "hover:border-fuchsia-300/45"
  },
  Web3: {
    overlay: "from-indigo-400/20 via-blue-300/5 to-transparent",
    categoryChip: "border-indigo-300/50 bg-indigo-400/15 text-indigo-100",
    statusChip: "border-indigo-200/40 bg-indigo-300/10 text-indigo-100",
    tag: "border-indigo-300/20 text-indigo-100/90",
    panel: "hover:border-indigo-300/45"
  },
  "Prediction Markets": {
    overlay: "from-orange-400/22 via-amber-300/8 to-transparent",
    categoryChip: "border-orange-300/60 bg-orange-400/20 text-orange-100",
    statusChip: "border-amber-200/45 bg-amber-300/12 text-amber-100",
    tag: "border-orange-300/25 text-orange-100/90",
    panel: "hover:border-orange-300/50"
  },
  Fleet: {
    overlay: "from-lime-400/20 via-green-300/5 to-transparent",
    categoryChip: "border-lime-300/50 bg-lime-400/15 text-lime-100",
    statusChip: "border-green-200/40 bg-green-300/10 text-green-100",
    tag: "border-lime-300/20 text-lime-100/90",
    panel: "hover:border-lime-300/45"
  },
  "Risk Intelligence": {
    overlay: "from-teal-300/25 via-cyan-300/10 to-transparent",
    categoryChip: "border-teal-200/55 bg-teal-300/18 text-teal-100",
    statusChip: "border-cyan-200/45 bg-cyan-300/12 text-cyan-100",
    tag: "border-teal-300/25 text-teal-100/90",
    panel: "hover:border-teal-300/50"
  }
};

const defaultSkin = {
  overlay: "from-primary/20 via-primary/5 to-transparent",
  categoryChip: "border-primary/35 bg-primary/18 text-primary",
  statusChip: "border-emerald-400/30 bg-emerald-500/10 text-emerald-300",
  tag: "border-border-dark text-slate-300",
  panel: "hover:border-primary/45"
};

export function ProjectCard({ project, delay = 0, className, layout = "default" }: ProjectCardProps) {
  const isLiveExternal = Boolean(project.liveUrl?.startsWith("http"));
  const isGithubExternal = Boolean(project.githubUrl?.startsWith("http"));
  const revealStyle = { transitionDelay: `${delay}ms` } as CSSProperties;
  const skin = categorySkinMap[project.category] ?? defaultSkin;

  const mediaHeightClass =
    layout === "hero"
      ? "h-64 sm:h-72"
      : layout === "compact"
        ? "h-44 sm:h-48"
        : "h-52 sm:h-56";

  return (
    <article
      className={cn(
        "project-card signature-card group flex h-full flex-col overflow-hidden rounded-xl border border-border-dark bg-surface-dark-alt transition-all duration-300",
        skin.panel,
        className
      )}
      data-reveal="up"
      style={revealStyle}
    >
      <div className={cn("relative overflow-hidden", mediaHeightClass)}>
        <div className={cn("absolute inset-0 z-[1] bg-gradient-to-br opacity-80", skin.overlay)} />
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-surface-dark-alt to-transparent opacity-60" />
        <Image
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          src={project.imageUrl}
          alt={project.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute right-4 top-4 z-20">
          <div className="flex items-center gap-2">
            <span
              className={cn(
                "rounded border px-2 py-1 text-[10px] font-bold uppercase tracking-widest backdrop-blur-md",
                skin.categoryChip
              )}
            >
              {project.category}
            </span>
            <span
              className={cn(
                "rounded border px-2 py-1 text-[10px] font-bold uppercase tracking-widest backdrop-blur-md",
                skin.statusChip
              )}
            >
              {project.status}
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-6">
        <h3 className="mb-2 text-lg font-bold text-slate-100 sm:text-xl">{project.title}</h3>
        <p className="mb-2 text-xs uppercase tracking-widest text-primary/80">
          {project.role} - {project.year}
        </p>
        <p className="line-clamp-3 mb-4 text-sm leading-relaxed text-slate-400">{project.description}</p>
        <p className="mb-5 flex items-center gap-2 text-xs text-slate-300">
          <Icon name="analytics" className="text-primary" />
          <span>{project.impact}</span>
        </p>
        <div className="mt-auto flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={`${project.title}-${tag}`}
              className={cn(
                "rounded-md border bg-background-dark px-3 py-1 text-[11px] font-medium uppercase tracking-tighter",
                skin.tag
              )}
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <Link
            href={`/case-studies#${project.caseStudySlug}`}
            className="flex min-w-[110px] flex-1 items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-xs font-bold text-background-dark transition-all hover:bg-primary-glow sm:text-sm"
          >
            Case Study
            <Icon name="arrow_forward" className="text-sm" />
          </Link>

          {project.liveUrl ? (
            <Link
              href={project.liveUrl}
              target={isLiveExternal ? "_blank" : undefined}
              rel={isLiveExternal ? "noreferrer" : undefined}
              className="flex min-w-[90px] flex-1 items-center justify-center gap-2 rounded-lg border border-border-dark bg-background-dark px-4 py-2 text-xs font-bold text-slate-200 transition-all hover:border-primary/50 sm:text-sm"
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
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-border-dark bg-background-dark text-slate-200 transition-all hover:border-primary/50 hover:text-primary"
              aria-label={`${project.title} source code`}
            >
              <Icon name="code" />
            </Link>
          ) : null}
        </div>
      </div>
    </article>
  );
}


