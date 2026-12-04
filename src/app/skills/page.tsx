import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/skills";

export const metadata: Metadata = {
  title: "Technical Skills",
  description:
    "Categorized backend, database, frontend, AI/LLM, infrastructure, and engineering skills supported by Surendra Kumar's projects.",
  alternates: { canonical: "/skills" },
};

export default function SkillsPage() {
  return (
    <main className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-12 space-y-10">
      <div className="space-y-3 max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-widest text-secondary-text">
          Technical Capabilities
        </p>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-near-black tracking-tight">
          Skills &amp;{" "}
          <span className="relative inline-block">
            Stack.
            <svg
              className="absolute left-0 -bottom-1.5 w-full h-2.5 text-muted-rose pointer-events-none"
              viewBox="0 0 120 10"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M2 7.5C36 3 84 2.5 118 6"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h1>
        <p className="text-[17px] text-secondary-text leading-relaxed">
          Technologies and engineering practices actively used across my backend, AI, and full-stack projects.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SKILL_CATEGORIES.map((category) => (
          <article
            key={category.id}
            className="rounded-[24px] bg-warm-cream border border-outline-subtle/35 p-6 sm:p-7 space-y-5 shadow-sm"
          >
            <div className="space-y-1.5">
              <span className="font-mono text-xs uppercase tracking-wider text-secondary-text">
                {category.title}
              </span>
              <h2 className="font-display font-bold text-2xl text-near-black">
                {category.title}
              </h2>
              <p className="text-sm text-muted-text leading-relaxed">
                {category.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {category.items.map((item) => (
                <span
                  key={item}
                  className="px-3.5 py-1.5 rounded-full bg-blush-pink/55 border border-outline-subtle/30 text-xs sm:text-sm font-medium text-near-black"
                >
                  {item}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="rounded-[24px] bg-warm-cream border border-outline-subtle/35 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="font-display font-bold text-xl text-near-black">
            See these technologies in action
          </h2>
          <p className="text-sm text-secondary-text">
            Inspect the architecture diagrams, database models, and API designs across all six case studies.
          </p>
        </div>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-near-black text-on-near-black text-sm font-medium hover:bg-hover-dark transition-colors shrink-0"
        >
          <span>View Projects</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </main>
  );
}
