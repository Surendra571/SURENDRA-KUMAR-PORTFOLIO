import type { Metadata } from "next";
import { Mail, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { ContactForm } from "@/components/ContactForm";
import { PROFILE } from "@/data/profile";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Surendra Kumar for Backend Engineering, Forward Deployed Engineering, or AI Engineering opportunities.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-widest text-secondary-text">
              Contact
            </p>
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-near-black tracking-tight">
              Have an interesting problem to solve?
            </h1>
            <p className="text-[17px] text-secondary-text leading-relaxed">
              I&apos;m always interested in connecting with people building useful products and solving meaningful engineering challenges.
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-3 p-4 rounded-2xl bg-warm-cream border border-outline-subtle/35">
              <MapPin className="w-5 h-5 text-near-black shrink-0" aria-hidden="true" />
              <div>
                <p className="text-xs text-secondary-text">Location</p>
                <p className="text-sm font-semibold text-near-black">
                  {PROFILE.location} (Open to in-office opportunities)
                </p>
              </div>
            </div>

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
    </main>
  );
}
