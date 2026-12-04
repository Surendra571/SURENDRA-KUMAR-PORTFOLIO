import type { Metadata } from "next";
import { ProjectFilters } from "@/components/ProjectFilters";

export const metadata: Metadata = {
  title: "Projects & Case Studies",
  description:
    "Six end-to-end engineering case studies across Backend Engineering, Forward Deployed Engineering, and AI Engineering.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <main className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-12 space-y-10">
      <div className="space-y-3 max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-widest text-secondary-text">
          Portfolio Case Studies
        </p>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-near-black tracking-tight">
          Engineering{" "}
          <span className="relative inline-block">
            Projects.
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
          Every project below links to a complete architectural case study grounded directly in the GitHub repository—covering system design, database models, API endpoints, reliability patterns, and automated tests.
        </p>
      </div>

      <ProjectFilters />
    </main>
  );
}
