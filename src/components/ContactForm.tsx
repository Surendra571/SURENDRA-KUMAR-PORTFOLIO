"use client";

import { useState, type FormEvent } from "react";
import { Send, CheckCircle2, AlertCircle, Info } from "lucide-react";
import { PROFILE } from "@/data/profile";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string; // Honeypot field for spam protection
}

export function ContactForm() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "",
  });
  const [startedAt] = useState<number>(() => Date.now());
  const [status, setStatus] = useState<{
    type: "idle" | "submitting" | "success" | "unconfigured" | "error";
    text: string;
  }>({ type: "idle", text: "" });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      setStatus({
        type: "error",
        text: "Please complete your name, email, subject, and message before sending.",
      });
      return;
    }

    setStatus({ type: "submitting", text: "Sending your message..." });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, startedAt }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        mode?: "email" | "unconfigured";
        message?: string;
        error?: string;
      };

      if (!res.ok) {
        setStatus({
          type: "error",
          text: data.error || "Unable to send your message right now. Please try again.",
        });
        return;
      }

      if (data.mode === "unconfigured") {
        setStatus({
          type: "unconfigured",
          text:
            data.message ||
            `Your message passed validation, but email delivery is not configured on this server yet. Please email me directly at ${PROFILE.email}.`,
        });
      } else {
        setStatus({
          type: "success",
          text: data.message || "Thank you! Your message has been sent.",
        });
        setForm({ name: "", email: "", subject: "", message: "", website: "" });
      }
    } catch {
      setStatus({
        type: "error",
        text: `Network error while sending. You can reach me directly at ${PROFILE.email}.`,
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-[24px] bg-warm-cream border border-outline-subtle/35 shadow-sm p-6 sm:p-8 space-y-5"
    >
      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label htmlFor="contact-name" className="block text-sm font-medium text-near-black">
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            maxLength={100}
            placeholder="Your name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-blush-pink/25 border border-outline-subtle/50 text-near-black placeholder:text-secondary-text/70 text-sm focus:outline-none focus:ring-2 focus:ring-near-black"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-email" className="block text-sm font-medium text-near-black">
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            maxLength={150}
            placeholder="you@company.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-blush-pink/25 border border-outline-subtle/50 text-near-black placeholder:text-secondary-text/70 text-sm focus:outline-none focus:ring-2 focus:ring-near-black"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-subject" className="block text-sm font-medium text-near-black">
          Subject
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          required
          maxLength={160}
          placeholder="Backend engineering role, AI project, or collaboration"
          value={form.subject}
          onChange={(e) => setForm({ ...form, subject: e.target.value })}
          className="w-full px-4 py-3 rounded-xl bg-blush-pink/25 border border-outline-subtle/50 text-near-black placeholder:text-secondary-text/70 text-sm focus:outline-none focus:ring-2 focus:ring-near-black"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-message" className="block text-sm font-medium text-near-black">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          maxLength={3000}
          placeholder="Tell me about the problem you are working on..."
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="w-full px-4 py-3 rounded-xl bg-blush-pink/25 border border-outline-subtle/50 text-near-black placeholder:text-secondary-text/70 text-sm focus:outline-none focus:ring-2 focus:ring-near-black resize-y"
        />
      </div>

      {status.type !== "idle" && (
        <div
          role={status.type === "error" ? "alert" : "status"}
          className={`flex items-start gap-3 p-4 rounded-xl border text-sm ${
            status.type === "success"
              ? "bg-blush-pink/40 border-near-black/30 text-near-black"
              : status.type === "unconfigured"
                ? "bg-blush-pink/40 border-muted-rose text-near-black"
                : status.type === "error"
                  ? "bg-red-50 border-red-300 text-red-900"
                  : "bg-blush-pink/25 border-outline-subtle/40 text-secondary-text"
          }`}
        >
          {status.type === "success" ? (
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          ) : status.type === "unconfigured" ? (
            <Info className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          ) : status.type === "error" ? (
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          ) : null}
          <div className="space-y-1">
            <p>{status.text}</p>
            {status.type === "unconfigured" && (
              <a
                href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(form.message)}`}
                className="inline-block font-semibold underline underline-offset-4"
              >
                Open in your email client →
              </a>
            )}
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={status.type === "submitting"}
        className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-near-black text-on-near-black text-sm font-medium transition-all duration-150 hover:bg-hover-dark hover:-translate-y-0.5 disabled:opacity-60 cursor-pointer"
      >
        <Send className="w-4 h-4" aria-hidden="true" />
        <span>{status.type === "submitting" ? "Sending..." : "Send Message"}</span>
      </button>
    </form>
  );
}
