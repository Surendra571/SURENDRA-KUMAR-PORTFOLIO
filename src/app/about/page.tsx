import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Compass,
  Download,
  GraduationCap,
  Route,
  Server,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  EDUCATION,
  ENGINEERING_JOURNEY,
  INTEREST_AREAS,
  PROFILE,
} from "@/data/profile";
import { CERTIFICATIONS } from "@/data/certifications";
import { PROJECTS } from "@/data/projects";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Surendra Kumar — early-career Backend, Forward Deployed, and AI Engineer based in Bengaluru, India.",
  alternates: { canonical: "/about" },
};

const INTEREST_ICONS = {
  server: Server,
  sparkles: Sparkles,
  compass: Compass,
  "shield-check": ShieldCheck,
} as const;

export default function AboutPage() {
  return (
    <main className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-12 space-y-14">
      {/* Intro Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-5 flex justify-center lg:justify-start">
          <div className="relative w-full max-w-[380px] rounded-[28px] bg-warm-cream border border-outline-subtle/35 p-3 shadow-md">
            <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-[20px] bg-[#FFFFFF]">
              <Image
                src={PROFILE.portraitPath}
                alt="Portrait of Surendra Kumar"
                fill
                sizes="(max-width: 768px) 90vw, 380px"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-5">
          <p className="font-mono text-xs uppercase tracking-widest text-secondary-text">
            About Surendra Kumar
          </p>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-near-black tracking-tight">
            Early-career engineer building{" "}
            <span className="relative inline-block">
              reliable systems.
              <svg
                className="absolute left-0 -bottom-1.5 w-full h-2.5 text-muted-rose pointer-events-none"
                viewBox="0 0 180 10"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M2 7.5C52 2.5 128 2.5 178 6.5"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>
          <p className="text-[17px] leading-relaxed text-near-black/90">
            I&apos;m {PROFILE.name}, an early-career software engineer based in {PROFILE.location} with a B.Sc. in Computer Science (AI/ML) and an MBA in Finance.
          </p>
          <p className="text-[16px] leading-relaxed text-secondary-text">
            My focus is turning real-world operational problems—such as e-commerce order risk, financial reconciliation, logistics pickup accountability, and support triage—into clean backend architectures where AI handles intelligence and deterministic code protects correctness.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-near-black text-on-near-black text-sm font-medium hover:bg-hover-dark transition-colors"
            >
              <span>Explore Case Studies</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <a
              href={PROFILE.resumePath}
              download="Surendra_Kumar_Resume.pdf"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-outline-subtle bg-warm-cream text-near-black text-sm font-medium hover:bg-hover-cream transition-colors"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>
        </div>
      </section>

      {/* Engineering Interests */}
      <section className="space-y-6">
        <h2 className="font-display font-bold text-3xl text-near-black">
          Engineering Interests
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {INTEREST_AREAS.map((area) => {
            const Icon = INTEREST_ICONS[area.icon];
            return (
              <article
                key={area.title}
                className="rounded-[22px] bg-warm-cream border border-outline-subtle/35 p-6 space-y-3"
              >
                <div className="w-10 h-10 rounded-full bg-blush-pink/65 flex items-center justify-center text-near-black">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-display font-bold text-lg text-near-black">
                  {area.title}
                </h3>
                <p className="text-sm text-muted-text leading-relaxed">
                  {area.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Education & Technical Journey */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 rounded-[24px] bg-warm-cream border border-outline-subtle/35 p-6 sm:p-7 space-y-6">
          <div className="flex items-center gap-3">
            <GraduationCap className="w-6 h-6 text-near-black" aria-hidden="true" />
            <h2 className="font-display font-bold text-2xl text-near-black">
              Education
            </h2>
          </div>
          <ol className="relative space-y-6 pl-6 border-l-2 border-muted-rose/50 ml-2">
            {EDUCATION.map((edu) => (
              <li key={edu.degree} className="relative space-y-1">
                <span
                  aria-hidden="true"
                  className="w-3.5 h-3.5 rounded-full bg-muted-rose absolute -left-[31px] top-1.5 ring-4 ring-warm-cream"
                />
                <span className="font-mono text-[11px] uppercase tracking-wider text-secondary-text">
                  {edu.level} • {edu.period}
                </span>
                <h3 className="font-display font-bold text-base text-near-black">
                  {edu.degree}
                </h3>
                <p className="text-xs font-medium text-secondary-text">
                  {edu.institution}
                </p>
                <p className="text-sm text-muted-text leading-relaxed">
                  {edu.description}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <div className="lg:col-span-7 rounded-[24px] bg-warm-cream border border-outline-subtle/35 p-6 sm:p-7 space-y-5">
          <div className="flex items-center gap-3">
            <Route className="w-6 h-6 text-near-black" aria-hidden="true" />
            <h2 className="font-display font-bold text-2xl text-near-black">
              Technical Journey
            </h2>
          </div>
          <ul className="space-y-3">
            {ENGINEERING_JOURNEY.map((step) => (
              <li
                key={step}
                className="flex items-start gap-3 text-[15px] text-near-black/90 leading-relaxed"
              >
                <span
                  aria-hidden="true"
                  className="w-2 h-2 rounded-full bg-muted-rose mt-2 shrink-0"
                />
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Projects & Achievements Summary */}
      <section className="space-y-6">
        <h2 className="font-display font-bold text-3xl text-near-black">
          Featured Systems Built
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {PROJECTS.map((p) => (
            <Link
              key={p.slug}
              href={`/projects/${p.slug}`}
              className="rounded-[20px] bg-warm-cream border border-outline-subtle/35 p-5 hover:bg-hover-cream transition-colors space-y-2"
            >
              <span className="font-mono text-xs text-secondary-text">
                {p.positioningLabel}
              </span>
              <h3 className="font-display font-bold text-lg text-near-black">
                {p.name}
              </h3>
              <p className="text-xs text-muted-text leading-relaxed">
                {p.tagline}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section className="rounded-[24px] bg-warm-cream border border-outline-subtle/35 p-6 sm:p-8 space-y-5">
        <div className="flex items-center gap-3">
          <Award className="w-6 h-6 text-near-black" aria-hidden="true" />
          <h2 className="font-display font-bold text-2xl text-near-black">
            Certifications
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.title}
              className="p-4 rounded-xl bg-blush-pink/35 border border-outline-subtle/25 space-y-1"
            >
              <span className="font-mono text-[11px] uppercase text-secondary-text">
                {cert.category}
              </span>
              <h3 className="text-sm font-bold text-near-black">{cert.title}</h3>
              <p className="text-xs text-secondary-text">{cert.issuer}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
