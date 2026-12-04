import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { BLOG_POSTS } from "@/data/blog";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: "Note Not Found" };
  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: `/blog/${post.slug}` },
  };
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <main className="w-full max-w-4xl mx-auto px-4 sm:px-8 py-12 space-y-8">
      <Link
        href="/blog"
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-outline-subtle bg-warm-cream/70 text-sm font-medium text-near-black hover:bg-warm-cream transition-colors"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        <span>Back to Technical Notes</span>
      </Link>

      <article className="rounded-[28px] bg-warm-cream border border-outline-subtle/35 p-7 sm:p-10 space-y-8 shadow-sm">
        <header className="space-y-4 border-b border-outline-subtle/25 pb-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-blush-pink text-xs font-semibold text-near-black">
              {post.category}
            </span>
            {post.isDraftExample && (
              <span className="px-3 py-1 rounded-full border border-muted-rose text-xs font-mono text-secondary-text">
                Draft Example
              </span>
            )}
            <span className="font-mono text-xs text-secondary-text">
              {post.readTime}
            </span>
          </div>

          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-near-black tracking-tight leading-tight">
            {post.title}
          </h1>
          <p className="text-[16px] text-secondary-text leading-relaxed">
            {post.summary}
          </p>
        </header>

        <div className="space-y-8">
          {post.sections.map((sec) => (
            <section key={sec.heading} className="space-y-3">
              <h2 className="font-display font-bold text-xl sm:text-2xl text-near-black">
                {sec.heading}
              </h2>
              {sec.paragraphs.map((para) => (
                <p
                  key={para}
                  className="text-[15px] leading-relaxed text-near-black/90"
                >
                  {para}
                </p>
              ))}
              {sec.codeSnippet && (
                <div className="rounded-xl overflow-hidden border border-outline-subtle/30">
                  <div className="px-4 py-2 bg-blush-secondary/50 text-xs font-mono text-near-black">
                    {sec.codeSnippet.caption}
                  </div>
                  <pre className="p-4 bg-near-black text-warm-cream font-mono text-xs overflow-x-auto leading-relaxed">
                    <code>{sec.codeSnippet.code}</code>
                  </pre>
                </div>
              )}
            </section>
          ))}
        </div>

        {post.relatedProject && (
          <div className="pt-6 border-t border-outline-subtle/25 flex flex-wrap items-center justify-between gap-4">
            <span className="text-sm text-secondary-text">
              Explore the full implementation in{" "}
              <strong className="text-near-black">{post.relatedProject.name}</strong>
            </span>
            <Link
              href={`/projects/${post.relatedProject.slug}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-near-black text-on-near-black text-xs sm:text-sm font-medium hover:bg-hover-dark transition-colors"
            >
              <span>View Case Study</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        )}
      </article>
    </main>
  );
}
