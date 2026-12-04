import Link from "next/link";
import {
  ArrowRight,
  Award,
  GraduationCap,
  Mail,
  Route,
  Sparkles,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { Hero } from "@/components/Hero";
import { ProjectFilters } from "@/components/ProjectFilters";
import { ContactForm } from "@/components/ContactForm";
import {
  EDUCATION,
  ENGINEERING_JOURNEY,
  PROFILE,
} from "@/data/profile";
import { SKILL_CATEGORIES } from "@/data/skills";
import { CERTIFICATIONS } from "@/data/certifications";

export default function HomePage() {
  return (
    <main className="w-full">
      {/* Hero + Highlights Bar */}
      <Hero />

      {/* Selected Projects Section */}
      <section
        id="work"
        aria-labelledby="projects-heading"
        className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-14"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-secondary-text">
              Selected Engineering Work
            </p>
            <h2
              id="projects-heading"
              className="font-display font-bold text-3xl sm:text-4xl text-near-black tracking-tight"
            >
              Featured{" "}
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
            </h2>
            <p className="text-[16px] text-secondary-text leading-relaxed">
              Six end-to-end systems built across backend reliability, AI agents, financial reconciliation, logistics, and real-time operations.
            </p>
          </div>

          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm font-semibold text-near-black hover:underline underline-offset-4 shrink-0"
          >
            <span>Explore all case studies</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <ProjectFilters />
      </section>

      {/* About Me Section */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-14"
      >
        <div className="rounded-[28px] bg-warm-cream border border-outline-subtle/35 shadow-sm p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="font-mono text-xs uppercase tracking-widest text-secondary-text">
              About Me
            </p>
            <h2
              id="about-heading"
              className="font-display font-bold text-3xl sm:text-4xl text-near-black tracking-tight"
            >
              Practical AI &amp; reliable backend systems.
            </h2>
            <p className="text-[16px] leading-relaxed text-near-black/90">
              {PROFILE.introduction}
            </p>
            <p className="text-[16px] leading-relaxed text-secondary-text">
              {PROFILE.secondaryIntro}
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-near-black text-on-near-black text-sm font-medium hover:bg-hover-dark transition-colors"
              >
                <span>Read Full Story</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-outline-subtle bg-blush-pink/30 text-near-black text-sm font-medium hover:bg-blush-pink/60 transition-colors"
              >
                <span>Let&apos;s Connect</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-[22px] bg-blush-pink/45 border border-outline-subtle/30 p-6 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-secondary-text">
              <Sparkles className="w-4 h-4 text-near-black" aria-hidden="true" />
              <span>Engineering Philosophy</span>
            </div>
            <blockquote className="font-display font-bold text-xl sm:text-2xl text-near-black leading-snug">
              &ldquo;{PROFILE.philosophy}&rdquo;
            </blockquote>
            <p className="text-sm text-secondary-text leading-relaxed">
              Every project combines probabilistic AI intelligence with deterministic Python validation, explicit state machines, idempotency, and audit trails.
            </p>
          </div>
        </div>
      </section>

      {/* Technical Skills Section */}
      <section
        id="skills"
        aria-labelledby="skills-heading"
        className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-14"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-secondary-text">
              Verified Technical Stack
            </p>
            <h2
              id="skills-heading"
              className="font-display font-bold text-3xl sm:text-4xl text-near-black tracking-tight"
            >
              Skills &amp;{" "}
              <span className="relative inline-block">
                Capabilities.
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
            </h2>
          </div>

          <Link
            href="/skills"
            className="inline-flex items-center gap-2 text-sm font-semibold text-near-black hover:underline underline-offset-4 shrink-0"
          >
            <span>View detailed skills</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((group) => (
            <article
              key={group.id}
              className="rounded-[22px] bg-warm-cream border border-outline-subtle/35 p-6 space-y-4 shadow-sm"
            >
              <div>
                <h3 className="font-display font-bold text-lg text-near-black">
                  {group.title}
                </h3>
                <p className="text-xs text-secondary-text mt-1 leading-relaxed">
                  {group.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 rounded-full bg-blush-pink/55 border border-outline-subtle/30 text-xs font-medium text-near-black"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Experience / Professional Journey & Education */}
      <section
        id="journey"
        aria-labelledby="journey-heading"
        className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-14"
      >
        <div className="space-y-2 max-w-2xl mb-8">
          <p className="font-mono text-xs uppercase tracking-widest text-secondary-text">
            Education, Journey &amp; Credentials
          </p>
          <h2
            id="journey-heading"
            className="font-display font-bold text-3xl sm:text-4xl text-near-black tracking-tight"
          >
            My Learning{" "}
            <span className="relative inline-block">
              Journey.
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
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Education */}
          <div className="lg:col-span-5 rounded-[24px] bg-warm-cream border border-outline-subtle/35 p-6 sm:p-7 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blush-pink/65 flex items-center justify-center text-near-black">
                <GraduationCap className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-display font-bold text-xl text-near-black">
                Education
              </h3>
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
                  <h4 className="font-display font-bold text-base text-near-black">
                    {edu.degree}
                  </h4>
                  <p className="text-xs font-medium text-secondary-text">
                    {edu.institution}
                  </p>
                  <p className="text-sm text-muted-text leading-relaxed pt-0.5">
                    {edu.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          {/* Engineering Journey + Certifications */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="rounded-[24px] bg-warm-cream border border-outline-subtle/35 p-6 sm:p-7 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blush-pink/65 flex items-center justify-center text-near-black">
                  <Route className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-display font-bold text-xl text-near-black">
                  Engineering Journey
                </h3>
              </div>
              <ul className="space-y-3">
                {ENGINEERING_JOURNEY.map((step) => (
                  <li
                    key={step}
                    className="flex items-start gap-3 text-sm text-near-black/90 leading-relaxed"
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

            <div className="rounded-[24px] bg-warm-cream border border-outline-subtle/35 p-6 sm:p-7 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blush-pink/65 flex items-center justify-center text-near-black">
                  <Award className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-display font-bold text-xl text-near-black">
                  Certifications
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.title}
                    className="p-3.5 rounded-xl bg-blush-pink/35 border border-outline-subtle/25 space-y-1"
                  >
                    <p className="text-xs font-semibold text-near-black leading-snug">
                      {cert.title}
                    </p>
                    <p className="text-[11px] text-secondary-text">
                      {cert.issuer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-14"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="font-mono text-xs uppercase tracking-widest text-secondary-text">
              Get in Touch
            </p>
            <h2
              id="contact-heading"
              className="font-display font-bold text-3xl sm:text-4xl text-near-black tracking-tight"
            >
              Have an interesting problem to solve?
            </h2>
            <p className="text-[16px] text-secondary-text leading-relaxed">
              I&apos;m always interested in connecting with people building useful products and solving meaningful engineering challenges.
            </p>

            <div className="space-y-3 pt-2">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-3 p-4 rounded-2xl bg-warm-cream border border-outline-subtle/35 hover:bg-hover-cream transition-colors"
              >
                <Mail className="w-5 h-5 text-near-black shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs text-secondary-text">Email</p>
                  <p className="text-sm font-semibold text-near-black">{PROFILE.email}</p>
                </div>
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 rounded-2xl bg-warm-cream border border-outline-subtle/35 hover:bg-hover-cream transition-colors"
              >
                <GithubIcon className="w-5 h-5 text-near-black shrink-0" />
                <div>
                  <p className="text-xs text-secondary-text">GitHub</p>
                  <p className="text-sm font-semibold text-near-black">github.com/Surendra571</p>
                </div>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 rounded-2xl bg-warm-cream border border-outline-subtle/35 hover:bg-hover-cream transition-colors"
              >
                <LinkedinIcon className="w-5 h-5 text-near-black shrink-0" />
                <div>
                  <p className="text-xs text-secondary-text">LinkedIn</p>
                  <p className="text-sm font-semibold text-near-black">linkedin.com/in/surendra571</p>
                </div>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}
