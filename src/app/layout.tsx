import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SITE_URL, PROFILE } from "@/data/profile";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Surendra Kumar — Backend Engineer, Forward Deployed & AI Engineer",
    template: "%s | Surendra Kumar",
  },
  description: PROFILE.introduction,
  keywords: [
    "Surendra Kumar",
    "Backend Engineer",
    "Forward Deployed Engineer",
    "AI Engineer",
    "Python",
    "FastAPI",
    "Django",
    "LangGraph",
    "RAG",
    "Bengaluru",
  ],
  authors: [{ name: PROFILE.name, url: PROFILE.github }],
  creator: PROFILE.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Surendra Kumar Portfolio",
    title: "Surendra Kumar — Backend Engineer & AI Enthusiast",
    description: PROFILE.headline,
  },
  twitter: {
    card: "summary_large_image",
    title: "Surendra Kumar — Backend Engineer & AI Enthusiast",
    description: PROFILE.headline,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.name,
    url: SITE_URL,
    email: `mailto:${PROFILE.email}`,
    jobTitle: "Backend Engineer & AI Engineer",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bengaluru",
      addressCountry: "IN",
    },
    sameAs: [PROFILE.github, PROFILE.linkedin],
  };

  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=Mulish:wght@400;500;600;700;800&family=Source+Code+Pro:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-blush-pink text-near-black font-body selection:bg-muted-rose/30 selection:text-near-black overflow-x-hidden">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <div className="relative min-h-screen flex flex-col">
          {/* Subtle Warm Cream Ambient Glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed -top-24 left-1/4 w-[620px] h-[500px] rounded-full bg-warm-cream/55 blur-3xl -z-10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none fixed bottom-0 right-1/5 w-[520px] h-[420px] rounded-full bg-warm-cream/40 blur-3xl -z-10"
          />
          <Navbar />
          <div className="flex-1">{children}</div>
          <Footer />
        </div>
      </body>
    </html>
  );
}
