import Link from "next/link";
import { Mail, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { PROFILE } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-outline-subtle/30 bg-blush-secondary/45 mt-16">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-2 max-w-md">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-display font-extrabold text-xl text-near-black"
            >
              <span>{PROFILE.name}</span>
              <span aria-hidden="true">✳</span>
            </Link>
            <p className="text-sm text-secondary-text leading-relaxed">
              {PROFILE.headline} Based in {PROFILE.location}.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-warm-cream border border-outline-subtle/40 text-sm font-medium text-near-black hover:bg-hover-cream hover:-translate-y-0.5 transition-all"
            >
              <GithubIcon className="w-4 h-4" />
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-secondary-text" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-warm-cream border border-outline-subtle/40 text-sm font-medium text-near-black hover:bg-hover-cream hover:-translate-y-0.5 transition-all"
            >
              <LinkedinIcon className="w-4 h-4" />
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-secondary-text" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-warm-cream border border-outline-subtle/40 text-sm font-medium text-near-black hover:bg-hover-cream hover:-translate-y-0.5 transition-all"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>{PROFILE.email}</span>
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-outline-subtle/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-secondary-text">
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/projects" className="hover:text-near-black transition-colors">
              Projects
            </Link>
            <Link href="/about" className="hover:text-near-black transition-colors">
              About
            </Link>
            <Link href="/skills" className="hover:text-near-black transition-colors">
              Skills
            </Link>
            <Link href="/blog" className="hover:text-near-black transition-colors">
              Blog
            </Link>
            <Link href="/contact" className="hover:text-near-black transition-colors">
              Contact
            </Link>
          </div>
          <p>© {new Date().getFullYear()} {PROFILE.name}. Built with Next.js, TypeScript & Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
}
