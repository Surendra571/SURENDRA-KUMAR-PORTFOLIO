"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, FileText } from "lucide-react";
import { BLOG_CATEGORIES, BLOG_POSTS, type BlogCategory } from "@/data/blog";

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | BlogCategory>("All");

  const visiblePosts =
    selectedCategory === "All"
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === selectedCategory);

  return (
    <main className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-12 space-y-10">
      <div className="space-y-3 max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-widest text-secondary-text">
          Engineering Notes
        </p>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-near-black tracking-tight">
          Technical{" "}
          <span className="relative inline-block">
            Notes &amp; Blog.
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
          Structured draft example notes documenting backend reliability, AI agent guardrails, and system design patterns from my projects. Full long-form articles are marked as drafts until published.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div
        role="tablist"
        aria-label="Filter technical notes by category"
        className="flex flex-wrap gap-2"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === "All"}
          onClick={() => setSelectedCategory("All")}
          className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
            selectedCategory === "All"
              ? "bg-near-black text-on-near-black"
              : "bg-warm-cream/80 border border-outline-subtle/40 text-near-black hover:bg-warm-cream"
          }`}
        >
          All ({BLOG_POSTS.length})
        </button>
        {BLOG_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={selectedCategory === cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
              selectedCategory === cat
                ? "bg-near-black text-on-near-black"
                : "bg-warm-cream/80 border border-outline-subtle/40 text-near-black hover:bg-warm-cream"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Posts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {visiblePosts.map((post) => (
          <article
            key={post.slug}
            className="rounded-[24px] bg-warm-cream border border-outline-subtle/35 p-6 sm:p-7 flex flex-col justify-between gap-5 shadow-sm"
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="px-3 py-1 rounded-full bg-blush-pink/65 text-xs font-semibold text-near-black">
                  {post.category}
                </span>
                <div className="flex items-center gap-2">
                  {post.isDraftExample && (
                    <span className="px-2.5 py-0.5 rounded-full border border-muted-rose text-[11px] font-mono text-secondary-text">
                      Draft Example
                    </span>
                  )}
                  <span className="font-mono text-xs text-secondary-text">
                    {post.readTime}
                  </span>
                </div>
              </div>

              <h2 className="font-display font-bold text-xl text-near-black leading-snug">
                <Link
                  href={`/blog/${post.slug}`}
                  className="hover:underline decoration-muted-rose decoration-2 underline-offset-4"
                >
                  {post.title}
                </Link>
              </h2>

              <p className="text-sm text-muted-text leading-relaxed">
                {post.summary}
              </p>
            </div>

            <div className="pt-4 border-t border-outline-subtle/25 flex items-center justify-between gap-3">
              <Link
                href={`/blog/${post.slug}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-near-black hover:underline underline-offset-4"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>Open Note</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              {post.relatedProject && (
                <Link
                  href={`/projects/${post.relatedProject.slug}`}
                  className="text-xs font-mono text-secondary-text hover:text-near-black"
                >
                  Related: {post.relatedProject.name}
                </Link>
              )}
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
