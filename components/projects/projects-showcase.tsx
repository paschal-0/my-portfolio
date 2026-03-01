"use client";

import { useMemo, useState } from "react";
import { projectFilters, projectItems } from "@/data/projects";
import { ProjectCard } from "@/components/projects/project-card";
import { Icon } from "@/components/ui/icon";

const ALL_PROJECTS_FILTER = "All Projects";
const INITIAL_PROJECTS_VISIBLE = 6;
const EDITORIAL_LAYOUT_PATTERN = [
  "lg:col-span-4",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-3",
  "lg:col-span-3",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-4"
] as const;

export function ProjectsShowcase() {
  const [activeFilter, setActiveFilter] = useState<string>(ALL_PROJECTS_FILTER);
  const [showAllProjects, setShowAllProjects] = useState(false);

  const orderedProjects = useMemo(
    () => [
      ...projectItems.filter((project) => project.featured),
      ...projectItems.filter((project) => !project.featured)
    ],
    []
  );

  const projectsByFilter = useMemo(() => {
    if (activeFilter === ALL_PROJECTS_FILTER) {
      return orderedProjects;
    }

    return orderedProjects.filter((project) => project.category === activeFilter);
  }, [activeFilter, orderedProjects]);

  const visibleProjects =
    activeFilter === ALL_PROJECTS_FILTER && !showAllProjects
      ? projectsByFilter.slice(0, INITIAL_PROJECTS_VISIBLE)
      : projectsByFilter;

  const hiddenProjectsCount = projectsByFilter.length - visibleProjects.length;
  const isEditorialLayout = activeFilter === ALL_PROJECTS_FILTER;

  const filterCounts = useMemo(() => {
    const counts = new Map<string, number>();
    counts.set(ALL_PROJECTS_FILTER, orderedProjects.length);

    for (const project of orderedProjects) {
      counts.set(project.category, (counts.get(project.category) ?? 0) + 1);
    }

    return counts;
  }, [orderedProjects]);

  function handleFilterChange(nextFilter: string) {
    setActiveFilter(nextFilter);
    setShowAllProjects(false);
  }

  return (
    <>
      <div className="mb-10 flex flex-col gap-5 sm:mb-12 sm:gap-6">
        <div className="custom-scrollbar flex items-center gap-2 overflow-x-auto pb-4">
          {projectFilters.map((filter, index) => {
            const isActive = filter === activeFilter;
            const count = filterCounts.get(filter) ?? 0;

            return (
              <button
                key={filter}
                onClick={() => handleFilterChange(filter)}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-xs transition-all sm:px-6 sm:text-sm ${
                  isActive
                    ? "bg-primary font-bold text-background-dark"
                    : "border border-border-dark bg-surface-dark-alt font-medium text-slate-300 hover:border-primary/50"
                }`}
                aria-pressed={isActive}
                data-reveal="zoom"
                style={{ transitionDelay: `${index * 36}ms` }}
              >
                {filter} <span className={isActive ? "text-background-dark/70" : "text-slate-500"}>({count})</span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        className={
          isEditorialLayout
            ? "grid grid-cols-1 gap-5 sm:gap-8 md:grid-cols-2 lg:grid-cols-6"
            : "grid grid-cols-1 gap-5 sm:gap-8 md:grid-cols-2 lg:grid-cols-3"
        }
      >
        {visibleProjects.map((project, index) => {
          const editorialClass = isEditorialLayout
            ? EDITORIAL_LAYOUT_PATTERN[index % EDITORIAL_LAYOUT_PATTERN.length]
            : "";
          const layout =
            isEditorialLayout && index === 0
              ? "hero"
              : isEditorialLayout && index % 3 === 1
                ? "compact"
                : "default";

          return (
            <ProjectCard
              key={project.slug}
              project={project}
              delay={index * 80}
              className={editorialClass}
              layout={layout}
            />
          );
        })}
      </div>

      {activeFilter === ALL_PROJECTS_FILTER && projectsByFilter.length > INITIAL_PROJECTS_VISIBLE ? (
        <div className="mt-12 flex justify-center sm:mt-20" data-reveal="up">
          <button
            onClick={() => setShowAllProjects((prev) => !prev)}
            className="group cta-motion flex items-center gap-3 rounded-xl border border-border-dark bg-surface-dark-alt px-6 py-3 text-sm font-bold text-slate-100 transition-all hover:border-primary/50 hover:bg-primary/10 sm:px-8 sm:py-4 sm:text-base"
          >
            <span>
              {showAllProjects
                ? "Show Fewer Projects"
                : `Show More Projects${hiddenProjectsCount > 0 ? ` (${hiddenProjectsCount})` : ""}`}
            </span>
            <Icon
              name="arrow_forward"
              className={`transition-transform ${showAllProjects ? "-rotate-90" : "rotate-90"}`}
            />
          </button>
        </div>
      ) : null}
    </>
  );
}
