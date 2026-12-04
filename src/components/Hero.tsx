"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Code2,
  Download,
  GraduationCap,
  Mail,
  MapPin,
  Trophy,
  CheckCircle2,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { Tilt3DCard } from "@/components/Tilt3DCard";
import { HIGHLIGHTS, PROFILE } from "@/data/profile";

const ICON_MAP = {
  briefcase: Briefcase,
  "map-pin": MapPin,
  "graduation-cap": GraduationCap,
  trophy: Trophy,
} as const;

export function Hero() {
  const [downloadedToast, setDownloadedToast] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleResumeClick = () => {
    setDownloadedToast(true);
    setTimeout(() => setDownloadedToast(false), 3500);
  };

  return (
    <section
      aria-label="Introduction"
      className="relative w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 pt-8 sm:pt-12 pb-12"
    >
      {/* Subtle 3D Floating Editorial Spheres */}
      {!prefersReducedMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden -z-10">
          <motion.div
            animate={{ y: [0, -14, 0], rotateZ: [0, 8, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="hidden md:block absolute top-10 right-[44%] w-16 h-16 rounded-full bg-gradient-to-br from-warm-cream via-blush-pink to-muted-rose/50 shadow-[0_14px_28px_-8px_rgba(117,93,89,0.28)] opacity-75"
          />
          <motion.div
            animate={{ y: [0, 12, 0], x: [0, -6, 0] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            className="hidden lg:block absolute bottom-32 left-[46%] w-10 h-10 rounded-full bg-gradient-to-tr from-muted-rose/60 to-warm-cream shadow-[0_10px_20px_-6px_rgba(117,93,89,0.25)] opacity-70"
          />
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-8">
        {/* Left Column: Editorial Intro */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.2, 0, 0, 1] }}
          className="lg:col-span-7 flex flex-col items-start gap-5"
        >
          <div className="space-y-2">
            <p className="font-display text-2xl sm:text-3xl font-medium text-near-black tracking-tight">
              Hey there, I&apos;m
            </p>
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[58px] lg:leading-[1.08] tracking-[-0.03em] text-near-black uppercase">
              {PROFILE.name}.
            </h1>
            <p className="font-display text-xl sm:text-2xl font-medium text-secondary-text">
              {PROFILE.heroSubtitle}
            </p>
          </div>

          <div className="space-y-3 max-w-xl text-[16px] sm:text-[18px] leading-relaxed text-near-black/90">
            <p>{PROFILE.heroDescription}</p>
            <p className="font-medium text-near-black">
              Let&apos;s build something{" "}
              <span className="relative inline-block">
                amazing together!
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
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </p>
          </div>

          {/* Primary Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/#work"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-near-black text-on-near-black text-[15px] font-medium transition-all duration-150 hover:bg-hover-dark hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-near-black focus-visible:ring-offset-2 focus-visible:ring-offset-blush-pink"
            >
              <Code2 className="w-4 h-4" aria-hidden="true" />
              <span>View My Work</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <a
              href={PROFILE.resumePath}
              download="Surendra_Kumar_Resume.pdf"
              onClick={handleResumeClick}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-outline-subtle bg-warm-cream/65 text-near-black text-[15px] font-medium transition-all duration-150 hover:bg-warm-cream hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-near-black focus-visible:ring-offset-2 focus-visible:ring-offset-blush-pink"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>

          {/* Social Pills */}
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-outline-subtle bg-warm-cream/55 text-near-black text-sm font-medium transition-all duration-150 hover:bg-warm-cream hover:-translate-y-0.5"
            >
              <GithubIcon className="w-4 h-4" />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-outline-subtle bg-warm-cream/55 text-near-black text-sm font-medium transition-all duration-150 hover:bg-warm-cream hover:-translate-y-0.5"
            >
              <LinkedinIcon className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-outline-subtle bg-warm-cream/55 text-near-black text-sm font-medium transition-all duration-150 hover:bg-warm-cream hover:-translate-y-0.5"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Email</span>
            </a>
          </div>

          {downloadedToast && (
            <div
              role="status"
              aria-live="polite"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-warm-cream border border-outline-subtle/50 text-xs font-medium text-near-black shadow-sm"
            >
              <CheckCircle2 className="w-4 h-4 text-near-black" aria-hidden="true" />
              <span>Downloading Surendra_Kumar_Resume.pdf</span>
            </div>
          )}
        </motion.div>

        {/* Right Column: Interactive 3D Layered Portrait Composition */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.2, 0, 0, 1] }}
          className="lg:col-span-5 flex justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-[400px] sm:max-w-[430px] group">
            <Tilt3DCard maxTilt={9} glareOpacity={0.25} className="rounded-[28px]">
              {/* Soft Blush 3D Backplane */}
              <div
                aria-hidden="true"
                style={{ transform: "translateZ(-24px)" }}
                className="absolute -inset-4 rounded-[36px] bg-soft-blush-blob/70 -rotate-2 shadow-inner"
              />
              <div
                aria-hidden="true"
                style={{ transform: "translateZ(-10px)" }}
                className="absolute inset-1.5 rounded-[30px] bg-warm-cream/75 rotate-1"
              />

              {/* Hand-drawn Muted Rose Accent Rays (Floating Z-Layer) */}
              <motion.svg
                aria-hidden="true"
                viewBox="0 0 48 48"
                fill="none"
                style={{ transform: "translateZ(38px)" }}
                animate={prefersReducedMotion ? undefined : { y: [0, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -right-4 w-12 h-12 text-muted-rose z-20 pointer-events-none"
              >
                <path
                  d="M10 30L22 10M24 34L40 20M28 42L44 38"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </motion.svg>

              {/* Floating 3D Editorial Pill Badge */}
              <motion.div
                style={{ transform: "translateZ(42px)" }}
                animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="hidden sm:flex items-center gap-2 absolute -bottom-4 -left-5 z-20 px-4 py-2 rounded-full bg-near-black text-on-near-black text-xs font-medium shadow-[0_12px_24px_-6px_rgba(23,20,20,0.35)]"
              >
                <span className="w-2 h-2 rounded-full bg-muted-rose animate-pulse" aria-hidden="true" />
                <span>Python · FastAPI · Django · AI</span>
              </motion.div>

              {/* Portrait Card */}
              <div
                style={{ transform: "translateZ(8px)" }}
                className="relative z-10 rounded-[28px] bg-warm-cream p-3 border border-outline-subtle/35 shadow-[0_22px_48px_-14px_rgba(23,20,20,0.16)]"
              >
                <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-[20px] bg-[#FFFFFF]">
                  <Image
                    src={PROFILE.portraitPath}
                    alt="Professional portrait of Surendra Kumar"
                    fill
                    priority
                    sizes="(max-width: 768px) 90vw, 420px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </Tilt3DCard>
          </div>
        </motion.div>
      </div>

      {/* Floating Warm Cream Highlights Bar */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.16, ease: [0.2, 0, 0, 1] }}
        className="mt-14 rounded-[24px] bg-warm-cream border border-outline-subtle/30 shadow-[0_12px_32px_-8px_rgba(23,20,20,0.08)] p-5 sm:p-6"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-outline-subtle/30">
          {HIGHLIGHTS.map((item) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <div
                key={item.title}
                className="flex items-center gap-4 lg:px-6 first:lg:pl-2 last:lg:pr-2 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="w-11 h-11 rounded-full bg-blush-pink/60 flex items-center justify-center shrink-0 text-near-black shadow-sm">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h2 className="font-display font-bold text-[15px] text-near-black leading-snug">
                    {item.title}
                  </h2>
                  <p className="text-[13px] text-secondary-text leading-snug mt-0.5">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
