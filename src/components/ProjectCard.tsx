"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  GitCompareArrows,
  CheckCircle2,
  Truck,
  Mic,
  Headphones,
  Layers,
  Activity,
  Lock,
} from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import { Tilt3DCard } from "@/components/Tilt3DCard";
import type { ProjectCaseStudy } from "@/data/projects";

interface ProjectCardProps {
  project: ProjectCaseStudy;
  index: number;
}

const PREVIEW_BADGES: Record<string, { badge: string; tiles: [string, string, string] }> = {
  "ordershield-ai": {
    badge: "Reliability",
    tiles: ["Risk Score", "Outbox + DLQ", "Circuit Breaker"],
  },
  finbridge: {
    badge: "FinTech",
    tiles: ["Reconcile", "Maker-Checker", "SHA-256"],
  },
  cargopulse: {
    badge: "120 Tests",
    tiles: ["Pickup Scan", "Recovery", "e-POD"],
  },
  "fieldops-ai": {
    badge: "59 Tests",
    tiles: ["Voice Intake", "10m Hold", "Dispatch"],
  },
  "meetmind-ai": {
    badge: "129 Tests",
    tiles: ["Live STT", "pgvector RAG", "Reminders"],
  },
  "ai-customer-support": {
    badge: "115 Tests",
    tiles: ["AI Triage", "SLA Engine", "RAG Copilot"],
  },
};

function getTileIcon(slug: string, tileIndex: number) {
  if (slug === "ordershield-ai") {
    return [ShieldCheck, Layers, Activity][tileIndex] || ShieldCheck;
  }
  if (slug === "finbridge") {
    return [GitCompareArrows, CheckCircle2, Lock][tileIndex] || GitCompareArrows;
  }
  if (slug === "cargopulse") {
    return [Activity, Truck, CheckCircle2][tileIndex] || Truck;
  }
  if (slug === "fieldops-ai") {
    return [Mic, Lock, Layers][tileIndex] || Mic;
  }
  if (slug === "meetmind-ai") {
    return [Mic, Layers, Activity][tileIndex] || Mic;
  }
  return [Headphones, Activity, ShieldCheck][tileIndex] || Headphones;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const isVisualRight = index % 2 === 1;
  const flatStack = project.techStack.flatMap((layer) => layer.items).slice(0, 8);
  const preview = PREVIEW_BADGES[project.slug] || {
    badge: "Case Study",
    tiles: ["Architecture", "Workflow", "Testing"] as [string, string, string],
  };
  const repoPath = project.githubUrl.replace("https://github.com/", "");

  return (
    <article className="group rounded-[26px] bg-warm-cream border border-outline-subtle/35 shadow-[0_10px_28px_-10px_rgba(23,20,20,0.07)] p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10 transition-shadow duration-200 hover:shadow-[0_18px_40px_-12px_rgba(23,20,20,0.12)]">
      {/* Visual Screen Preview Panel (5 cols, alternating left/right) */}
      <div className={`lg:col-span-5 ${isVisualRight ? "lg:order-2" : "lg:order-1"}`}>
        <Tilt3DCard maxTilt={7} glareOpacity={0.22} className="rounded-[20px]">
          <Link
            href={`/projects/${project.slug}`}
            className="block rounded-[20px] bg-blush-pink/60 border border-outline-subtle/30 p-5 sm:p-6 space-y-5 transition-colors hover:bg-blush-pink/75"
          >
            {/* Repo Bar */}
            <div
              style={{ transform: "translateZ(18px)" }}
              className="flex items-center justify-between gap-3"
            >
              <span className="font-mono text-xs text-secondary-text truncate">
                {repoPath}
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-warm-cream text-near-black text-xs font-semibold border border-outline-subtle/35 shrink-0">
                {preview.badge}
              </span>
            </div>

            {/* 3-Tile Screen Capability Preview */}
            <div
              style={{ transform: "translateZ(26px)" }}
              className="grid grid-cols-3 gap-2.5 sm:gap-3"
            >
              {preview.tiles.map((tileLabel, tileIdx) => {
                const TileIcon = getTileIcon(project.slug, tileIdx);
                return (
                  <div
                    key={tileLabel}
                    className="rounded-xl bg-warm-cream p-3.5 sm:p-4 border border-outline-subtle/25 flex flex-col items-start gap-2 shadow-sm"
                  >
                    <TileIcon className="w-5 h-5 text-near-black" aria-hidden="true" />
                    <span className="text-xs font-semibold text-near-black leading-tight">
                      {tileLabel}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Mini UI Route Preview Strip */}
            <div
              style={{ transform: "translateZ(14px)" }}
              className="rounded-xl bg-warm-cream/85 border border-outline-subtle/25 px-3.5 py-2.5 flex items-center justify-between text-[11px] font-mono text-secondary-text"
            >
              <span className="truncate">
                {project.walkthroughScreens[0]?.route || "/dashboard"}
              </span>
              <span className="text-near-black font-semibold shrink-0 ml-2">
                {project.walkthroughScreens.length} Screens →
              </span>
            </div>
          </Link>
        </Tilt3DCard>
      </div>

      {/* Editorial Details Panel (7 cols) */}
      <div className={`lg:col-span-7 flex flex-col items-start gap-4 ${isVisualRight ? "lg:order-1" : "lg:order-2"}`}>
        <span className="font-mono text-xs uppercase tracking-wider text-secondary-text">
          0{project.order} • {project.positioningLabel}
        </span>

        <h3 className="font-display font-bold text-2xl sm:text-3xl text-near-black tracking-tight leading-snug">
          <Link
            href={`/projects/${project.slug}`}
            className="hover:underline decoration-muted-rose decoration-2 underline-offset-4"
          >
            {project.name} — {project.title}
          </Link>
        </h3>

        <p className="text-[15px] leading-relaxed text-secondary-text">
          {project.summary}
        </p>

        {/* 2-Column Feature Bullets */}
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 w-full pt-1">
          {project.keyFeatures.slice(0, 6).map((feat) => (
            <li
              key={feat.title}
              className="flex items-start gap-2.5 text-[13px] text-near-black/90"
            >
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-full bg-muted-rose mt-2 shrink-0"
              />
              <span>{feat.title}</span>
            </li>
          ))}
        </ul>

        {/* Tech Pills */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          {flatStack.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 rounded-full bg-blush-pink/60 text-xs font-medium text-near-black"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-near-black text-on-near-black text-sm font-medium transition-all duration-150 hover:bg-hover-dark hover:-translate-y-0.5"
          >
            <GithubIcon className="w-4 h-4" />
            <span>GitHub</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>

          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-outline-subtle bg-blush-pink/40 text-near-black text-sm font-medium transition-all duration-150 hover:bg-blush-pink hover:-translate-y-0.5"
          >
            <span>View Case Study</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
