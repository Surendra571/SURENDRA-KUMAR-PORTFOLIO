import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Database,
  Layers,
  Lock,
  Monitor,
  Server,
  Sparkles,
  TestTube2,
  Wrench,
} from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import {
  PROJECTS,
  getAdjacentProjects,
  getProjectBySlug,
} from "@/data/projects";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: `${project.name} — ${project.title}`,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  const { prev, next } = getAdjacentProjects(project.slug);

  return (
    <main className="w-full max-w-6xl mx-auto px-4 sm:px-8 lg:px-10 py-10 space-y-12">
      {/* 19. Back to projects & top bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-outline-subtle bg-warm-cream/70 text-sm font-medium text-near-black hover:bg-warm-cream transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Projects</span>
        </Link>

        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-near-black text-on-near-black text-sm font-medium hover:bg-hover-dark transition-colors"
        >
          <GithubIcon className="w-4 h-4" />
          <span>View GitHub Repository</span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>

      {/* 1. Project Hero */}
      <section className="rounded-[28px] bg-warm-cream border border-outline-subtle/35 shadow-sm p-7 sm:p-10 space-y-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs font-semibold px-3 py-1 rounded-full bg-blush-pink text-near-black">
            CASE STUDY 0{project.order}
          </span>
          {project.categories.map((cat) => (
            <span
              key={cat}
              className="text-xs font-medium px-3 py-1 rounded-full border border-outline-subtle/40 bg-blush-pink/35 text-near-black"
            >
              {cat}
            </span>
          ))}
        </div>

        <div className="space-y-2">
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-near-black tracking-tight">
            {project.name}
          </h1>
          <p className="font-display text-lg sm:text-2xl font-medium text-secondary-text">
            {project.title}
          </p>
        </div>

        <p className="text-[16px] leading-relaxed text-near-black/90 max-w-3xl">
          {project.tagline}
        </p>

        <div className="flex flex-wrap gap-2 pt-1">
          {project.techStack.flatMap((t) => t.items).map((item) => (
            <span
              key={item}
              className="px-3 py-1 rounded-lg bg-blush-pink/40 border border-outline-subtle/25 font-mono text-xs text-near-black"
            >
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* 2. Project Introduction */}
      <section className="space-y-3">
        <h2 className="font-display font-bold text-2xl sm:text-3xl text-near-black">
          Project Introduction
        </h2>
        <p className="text-[16px] leading-relaxed text-near-black/90">
          {project.introduction}
        </p>
      </section>

      {/* 3. Business Problem & 4. Why I Built It */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-[24px] bg-warm-cream border border-outline-subtle/35 p-6 sm:p-8 space-y-4">
          <h2 className="font-display font-bold text-2xl text-near-black">
            Business Problem
          </h2>
          <ul className="space-y-3">
            {project.businessProblem.map((prob) => (
              <li
                key={prob}
                className="flex items-start gap-3 text-[15px] text-near-black/90 leading-relaxed"
              >
                <span
                  aria-hidden="true"
                  className="w-2 h-2 rounded-full bg-muted-rose mt-2 shrink-0"
                />
                <span>{prob}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5 rounded-[24px] bg-blush-secondary/50 border border-outline-subtle/35 p-6 sm:p-8 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-secondary-text">
            <Sparkles className="w-4 h-4 text-near-black" aria-hidden="true" />
            <span>Motivation</span>
          </div>
          <h2 className="font-display font-bold text-2xl text-near-black">
            Why I Built It
          </h2>
          <p className="text-[15px] leading-relaxed text-near-black/90">
            {project.whyIBuiltIt}
          </p>
        </div>
      </section>

      {/* 5. Proposed Solution */}
      <section className="rounded-[24px] bg-warm-cream border border-outline-subtle/35 p-6 sm:p-8 space-y-4">
        <h2 className="font-display font-bold text-2xl sm:text-3xl text-near-black">
          Proposed Solution
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {project.proposedSolution.map((sol) => (
            <div
              key={sol}
              className="flex items-start gap-3 p-4 rounded-xl bg-blush-pink/35 border border-outline-subtle/25"
            >
              <CheckCircle2
                className="w-5 h-5 text-near-black shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p className="text-sm text-near-black/90 leading-relaxed">{sol}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Key Features */}
      <section className="space-y-5">
        <h2 className="font-display font-bold text-2xl sm:text-3xl text-near-black">
          Key Features
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {project.keyFeatures.map((feat) => (
            <article
              key={feat.title}
              className="rounded-[20px] bg-warm-cream border border-outline-subtle/35 p-6 space-y-2"
            >
              <h3 className="font-display font-bold text-base text-near-black">
                {feat.title}
              </h3>
              <p className="text-sm text-muted-text leading-relaxed">
                {feat.detail}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* 7. End-to-End Workflow */}
      <section className="space-y-5">
        <h2 className="font-display font-bold text-2xl sm:text-3xl text-near-black">
          End-to-End Workflow
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {project.workflowSteps.map((wf) => (
            <div
              key={wf.step}
              className="rounded-[20px] bg-warm-cream border border-outline-subtle/35 p-5 space-y-2"
            >
              <span className="font-mono text-xs font-bold text-muted-rose">
                STEP {wf.step}
              </span>
              <h3 className="font-display font-bold text-sm text-near-black">
                {wf.title}
              </h3>
              <p className="text-xs text-muted-text leading-relaxed">
                {wf.detail}
              </p>
            </div>
          ))}
        </div>
        <ArchitectureDiagram
          title="Workflow Sequence Diagram"
          chart={project.workflowMermaid}
        />
      </section>

      {/* 8. System Architecture Diagram */}
      <section className="space-y-5">
        <div className="flex items-center gap-3">
          <Layers className="w-6 h-6 text-near-black" aria-hidden="true" />
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-near-black">
            System Architecture
          </h2>
        </div>
        <ArchitectureDiagram
          title={`${project.name} — High-Level Architecture`}
          chart={project.architectureMermaid}
        />
      </section>

      {/* 9. Database Architecture */}
      <section className="rounded-[24px] bg-warm-cream border border-outline-subtle/35 p-6 sm:p-8 space-y-5">
        <div className="flex items-center gap-3">
          <Database className="w-6 h-6 text-near-black" aria-hidden="true" />
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-near-black">
            Database Architecture
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="p-4 rounded-xl bg-blush-pink/35 border border-outline-subtle/25">
            <p className="font-mono text-xs text-secondary-text uppercase">Engine</p>
            <p className="font-semibold text-near-black mt-1">
              {project.databaseArchitecture.engine}
            </p>
          </div>
          <div className="p-4 rounded-xl bg-blush-pink/35 border border-outline-subtle/25">
            <p className="font-mono text-xs text-secondary-text uppercase">Tenancy &amp; Isolation</p>
            <p className="font-semibold text-near-black mt-1">
              {project.databaseArchitecture.tenancy}
            </p>
          </div>
        </div>
        <p className="text-sm text-muted-text leading-relaxed">
          {project.databaseArchitecture.summary}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {project.databaseArchitecture.entities.map((ent) => (
            <div
              key={ent.name}
              className="p-4 rounded-xl bg-blush-pink/25 border border-outline-subtle/25 space-y-1"
            >
              <p className="font-mono text-xs font-bold text-near-black">
                {ent.name}
              </p>
              <p className="text-xs text-muted-text leading-relaxed">
                {ent.purpose}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 10. API Design and Implementation */}
      <section className="rounded-[24px] bg-warm-cream border border-outline-subtle/35 p-6 sm:p-8 space-y-5">
        <div className="flex items-center gap-3">
          <Server className="w-6 h-6 text-near-black" aria-hidden="true" />
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-near-black">
            API Design &amp; Implementation
          </h2>
        </div>
        <p className="text-sm font-medium text-near-black">
          {project.apiDesign.style}
        </p>
        <p className="text-sm text-muted-text">{project.apiDesign.summary}</p>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-outline-subtle/40 text-xs font-mono uppercase text-secondary-text">
                <th className="py-2.5 pr-4">Method</th>
                <th className="py-2.5 pr-4">Endpoint</th>
                <th className="py-2.5">Purpose</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-subtle/20">
              {project.apiDesign.endpoints.map((ep) => (
                <tr key={ep.path}>
                  <td className="py-3 pr-4">
                    <span className="inline-block px-2.5 py-0.5 rounded-md bg-near-black text-on-near-black font-mono text-xs font-semibold">
                      {ep.method}
                    </span>
                  </td>
                  <td className="py-3 pr-4 font-mono text-xs text-near-black whitespace-nowrap">
                    {ep.path}
                  </td>
                  <td className="py-3 text-xs sm:text-sm text-muted-text">
                    {ep.description}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 11. Important Engineering Decisions & 12. Technical Challenges */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-[24px] bg-warm-cream border border-outline-subtle/35 p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2.5">
            <Wrench className="w-5 h-5 text-near-black" aria-hidden="true" />
            <h2 className="font-display font-bold text-2xl text-near-black">
              Important Engineering Decisions
            </h2>
          </div>
          <div className="space-y-4">
            {project.engineeringDecisions.map((dec) => (
              <div
                key={dec.title}
                className="p-4 rounded-xl bg-blush-pink/30 border border-outline-subtle/25 space-y-1.5"
              >
                <h3 className="font-display font-bold text-sm text-near-black">
                  {dec.title}
                </h3>
                <p className="text-xs font-semibold text-secondary-text">
                  Decision: {dec.choice}
                </p>
                <p className="text-xs text-muted-text leading-relaxed">
                  {dec.rationale}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[24px] bg-warm-cream border border-outline-subtle/35 p-6 sm:p-8 space-y-4">
          <h2 className="font-display font-bold text-2xl text-near-black">
            Technical Challenges
          </h2>
          <div className="space-y-4">
            {project.technicalChallenges.map((ch) => (
              <div
                key={ch.challenge}
                className="p-4 rounded-xl bg-blush-pink/30 border border-outline-subtle/25 space-y-1.5"
              >
                <h3 className="font-display font-bold text-sm text-near-black">
                  {ch.challenge}
                </h3>
                <p className="text-xs text-muted-text leading-relaxed">
                  {ch.solution}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 13. Security & Reliability + 14. Testing & Validation */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-[24px] bg-warm-cream border border-outline-subtle/35 p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2.5">
            <Lock className="w-5 h-5 text-near-black" aria-hidden="true" />
            <h2 className="font-display font-bold text-2xl text-near-black">
              Security &amp; Reliability
            </h2>
          </div>
          <ul className="space-y-2.5">
            {project.securityAndReliability.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm text-near-black/90 leading-relaxed"
              >
                <CheckCircle2
                  className="w-4 h-4 text-near-black shrink-0 mt-1"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-[24px] bg-warm-cream border border-outline-subtle/35 p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2.5">
            <TestTube2 className="w-5 h-5 text-near-black" aria-hidden="true" />
            <h2 className="font-display font-bold text-2xl text-near-black">
              Testing &amp; Validation
            </h2>
          </div>
          <p className="text-sm text-muted-text leading-relaxed">
            {project.testingAndValidation.summary}
          </p>
          <div className="flex flex-wrap gap-2">
            {project.testingAndValidation.frameworks.map((fw) => (
              <span
                key={fw}
                className="px-3 py-1 rounded-full bg-blush-pink/60 font-mono text-xs text-near-black"
              >
                {fw}
              </span>
            ))}
          </div>
          <ul className="space-y-2">
            {project.testingAndValidation.highlights.map((hl) => (
              <li
                key={hl}
                className="flex items-start gap-2.5 text-sm text-near-black/90"
              >
                <span
                  aria-hidden="true"
                  className="w-2 h-2 rounded-full bg-muted-rose mt-2 shrink-0"
                />
                <span>{hl}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 15. Technology Stack */}
      <section className="space-y-5">
        <h2 className="font-display font-bold text-2xl sm:text-3xl text-near-black">
          Technology Stack
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {project.techStack.map((layer) => (
            <div
              key={layer.layer}
              className="rounded-[20px] bg-warm-cream border border-outline-subtle/35 p-5 space-y-3"
            >
              <h3 className="font-mono text-xs uppercase tracking-wider text-secondary-text">
                {layer.layer}
              </h3>
              <ul className="space-y-1.5">
                {layer.items.map((item) => (
                  <li
                    key={item}
                    className="text-sm font-medium text-near-black"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 16. Screenshots & Product Walkthrough */}
      <section className="space-y-5">
        <div className="flex items-center gap-2.5">
          <Monitor className="w-6 h-6 text-near-black" aria-hidden="true" />
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-near-black">
            Product Walkthrough &amp; UI Modules
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {project.walkthroughScreens.map((screen) => (
            <article
              key={screen.title}
              className="rounded-[22px] bg-warm-cream border border-outline-subtle/35 overflow-hidden flex flex-col"
            >
              <div className="px-4 py-2.5 bg-blush-secondary/50 border-b border-outline-subtle/30 flex items-center justify-between">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-muted-rose" />
                  <span className="w-2.5 h-2.5 rounded-full bg-outline-subtle" />
                  <span className="w-2.5 h-2.5 rounded-full bg-blush-pink" />
                </div>
                <span className="font-mono text-[11px] text-secondary-text">
                  {screen.route}
                </span>
              </div>
              <div className="p-5 space-y-3 flex-1">
                <h3 className="font-display font-bold text-base text-near-black">
                  {screen.title}
                </h3>
                <p className="text-xs text-muted-text leading-relaxed">
                  {screen.description}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {screen.highlights.map((h) => (
                    <span
                      key={h}
                      className="px-2.5 py-0.5 rounded-full bg-blush-pink/55 text-[11px] font-medium text-near-black"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 17. What I Learned */}
      <section className="rounded-[24px] bg-warm-cream border border-outline-subtle/35 p-6 sm:p-8 space-y-4">
        <h2 className="font-display font-bold text-2xl sm:text-3xl text-near-black">
          What I Learned
        </h2>
        <ul className="space-y-2.5">
          {project.whatILearned.map((lesson) => (
            <li
              key={lesson}
              className="flex items-start gap-3 text-[15px] text-near-black/90 leading-relaxed"
            >
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-muted-rose mt-2 shrink-0"
              />
              <span>{lesson}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 18. GitHub Link + 19. Back + 20. Previous / Next Project Navigation */}
      <section className="pt-4 border-t border-outline-subtle/30 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-outline-subtle bg-warm-cream text-sm font-medium text-near-black hover:bg-hover-cream transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to All Projects</span>
          </Link>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-near-black text-on-near-black text-sm font-medium hover:bg-hover-dark transition-colors"
          >
            <GithubIcon className="w-4 h-4" />
            <span>Explore Source on GitHub</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <nav
          aria-label="Project case study pagination"
          className="grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {prev ? (
            <Link
              href={`/projects/${prev.slug}`}
              className="rounded-[20px] bg-warm-cream border border-outline-subtle/35 p-5 hover:bg-hover-cream transition-colors flex items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <span className="font-mono text-[11px] uppercase text-secondary-text">
                  ← Previous Project
                </span>
                <p className="font-display font-bold text-base text-near-black">
                  {prev.name}
                </p>
              </div>
              <ArrowLeft className="w-5 h-5 text-near-black shrink-0" aria-hidden="true" />
            </Link>
          ) : (
            <div />
          )}

          {next ? (
            <Link
              href={`/projects/${next.slug}`}
              className="rounded-[20px] bg-warm-cream border border-outline-subtle/35 p-5 hover:bg-hover-cream transition-colors flex items-center justify-between gap-4 text-right sm:col-start-2"
            >
              <ArrowRight className="w-5 h-5 text-near-black shrink-0" aria-hidden="true" />
              <div className="space-y-1 ml-auto">
                <span className="font-mono text-[11px] uppercase text-secondary-text">
                  Next Project →
                </span>
                <p className="font-display font-bold text-base text-near-black">
                  {next.name}
                </p>
              </div>
            </Link>
          ) : (
            <div />
          )}
        </nav>
      </section>
    </main>
  );
}
