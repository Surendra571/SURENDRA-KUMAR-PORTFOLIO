import { NextRequest, NextResponse } from "next/server";
import { PROFILE } from "@/data/profile";

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + 60_000 });
    return false;
  }
  if (entry.count >= 5) {
    return true;
  }
  entry.count += 1;
  return false;
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a minute before trying again." },
      { status: 429 }
    );
  }

  let body: {
    name?: unknown;
    email?: unknown;
    subject?: unknown;
    message?: unknown;
    website?: unknown;
    startedAt?: unknown;
  };

  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  // Honeypot spam check
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true, mode: "email", message: "Message received." });
  }

  // Submission timing check (< 1.5s suggests automated bot)
  if (typeof body.startedAt === "number" && Date.now() - body.startedAt < 1500) {
    return NextResponse.json(
      { error: "Submission was too fast. Please review your message and try again." },
      { status: 400 }
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || name.length < 2 || name.length > 100) {
    return NextResponse.json(
      { error: "Please provide a valid name (2–100 characters)." },
      { status: 400 }
    );
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email) || email.length > 150) {
    return NextResponse.json(
      { error: "Please provide a valid email address." },
      { status: 400 }
    );
  }

  if (!subject || subject.length < 3 || subject.length > 160) {
    return NextResponse.json(
      { error: "Please provide a subject (3–160 characters)." },
      { status: 400 }
    );
  }

  if (!message || message.length < 10 || message.length > 3000) {
    return NextResponse.json(
      { error: "Please provide a message (10–3000 characters)." },
      { status: 400 }
    );
  }

  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    try {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>",
          to: [PROFILE.email],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
        }),
      });

      if (!resendRes.ok) {
        return NextResponse.json(
          {
            error: `Email service returned an error. Please email me directly at ${PROFILE.email}.`,
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        mode: "email",
        message: "Thank you! Your message has been sent to Surendra Kumar.",
      });
    } catch {
      return NextResponse.json(
        { error: `Failed to reach email service. Please email ${PROFILE.email} directly.` },
        { status: 502 }
      );
    }
  }

  return NextResponse.json({
    ok: true,
    mode: "unconfigured",
    message: `Your message passed validation, but automated email delivery (RESEND_API_KEY) is not configured in this environment yet. You can reach me directly at ${PROFILE.email}.`,
  });
}
