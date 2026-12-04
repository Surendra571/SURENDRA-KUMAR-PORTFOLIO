"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import type { ProjectCaseStudy } from "@/data/projects";

interface ProjectCardProps {
  project: ProjectCaseStudy;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const flatStack = project.techStack.flatMap((layer) => layer.items).slice(0, 6);

  return (
    <article className="group h-full rounded-[24px] bg-warm-cream border border-outline-subtle/35 shadow-[0_8px_24px_-8px_rgba(23,20,20,0.06)] p-6 sm:p-7 flex flex-col justify-between gap-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_16px_36px_-10px_rgba(23,20,20,0.12)] hover:border-muted-rose/70">
      <div className="space-y-4">
        {/* Top Row: Number & Positioning Badges */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs font-medium text-secondary-text">
            0{project.order} / CASE STUDY
          </span>
          <div className="flex flex-wrap gap-1.5">
            {project.categories.map((cat) => (
              <span
                key={cat}
                className="px-2.5 py-0.5 rounded-full bg-blush-pink/70 border border-outline-subtle/30 text-[11px] font-semibold text-near-black"
              >
                {cat}
              </span>
            ))}
          </div>
        </div>

        {/* Title & Tagline */}
        <div className="space-y-2">
          <h3 className="font-display font-bold text-xl sm:text-2xl text-near-black tracking-tight">
            <Link
              href={`/projects/${project.slug}`}
              className="hover:underline decoration-muted-rose decoration-2 underline-offset-4"
            >
              {project.name}
            </Link>
          </h3>
          <p className="text-sm font-semibold text-secondary-text">
            {project.title}
          </p>
          <p className="text-[14px] leading-relaxed text-muted-text">
            {project.summary}
          </p>
        </div>

        {/* Tech Pills */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {flatStack.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-lg bg-blush-pink/35 border border-outline-subtle/20 font-mono text-[11px] text-near-black/90"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Footer Actions */}
      <div className="pt-4 border-t border-outline-subtle/25 flex flex-wrap items-center justify-between gap-3">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-near-black text-on-near-black text-xs sm:text-sm font-medium transition-all duration-150 hover:bg-hover-dark"
        >
          <span>Read Case Study</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>

        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-outline-subtle/50 bg-blush-pink/25 text-xs sm:text-sm font-medium text-near-black hover:bg-blush-pink/55 transition-colors"
        >
          <GithubIcon className="w-3.5 h-3.5" />
          <span>GitHub</span>
          <ArrowUpRight className="w-3 h-3 text-secondary-text" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
