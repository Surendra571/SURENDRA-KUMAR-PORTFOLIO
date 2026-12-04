"use client";

import { useState } from "react";
import { PROJECTS, type ProjectCategory } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";

type FilterOption = "All" | ProjectCategory;

const FILTERS: FilterOption[] = ["All", "FDE", "SDE", "AI Engineering"];

export function ProjectFilters() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");

  const filteredProjects =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(activeFilter));

  return (
    <div className="space-y-8">
      {/* Filter Pills */}
      <div
        role="tablist"
        aria-label="Filter projects by engineering discipline"
        className="flex flex-wrap items-center gap-2.5"
      >
        {FILTERS.map((filter) => {
          const selected = activeFilter === filter;
          const count =
            filter === "All"
              ? PROJECTS.length
              : PROJECTS.filter((p) => p.categories.includes(filter)).length;

          return (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveFilter(filter)}
              className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full text-sm font-medium transition-all duration-150 cursor-pointer ${
                selected
                  ? "bg-near-black text-on-near-black shadow-sm"
                  : "bg-warm-cream/75 border border-outline-subtle/40 text-near-black hover:bg-warm-cream"
              }`}
            >
              <span>{filter}</span>
              <span
                className={`text-xs px-1.5 py-0.5 rounded-full ${
                  selected
                    ? "bg-warm-cream/20 text-on-near-black"
                    : "bg-blush-pink/70 text-secondary-text"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Alternating Editorial Showcase Stack */}
      <div className="flex flex-col gap-8">
        {filteredProjects.map((project, idx) => (
          <ProjectCard key={project.slug} project={project} index={idx} />
        ))}
      </div>
    </div>
  );
}
