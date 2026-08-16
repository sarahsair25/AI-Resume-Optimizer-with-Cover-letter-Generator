import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts, getBlogPost } from "@/lib/blog-posts";
import { JsonLd } from "@/components/JsonLd";

const siteUrl = process.env.NEXT_PUBLIC_APP_URL || "https://resumatch.ai";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const post = getBlogPost(params.slug);
  if (!post) return { title: "Not Found" };

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      url: `${siteUrl}/blog/${post.slug}`,
      publishedTime: post.date,
    },
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getBlogPost(params.slug);
  if (!post) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: {
      "@type": "Organization",
      name: "ResuMatch AI",
    },
    publisher: {
      "@type": "Organization",
      name: "ResuMatch AI",
      logo: { "@type": "ImageObject", url: `${siteUrl}/opengraph-image` },
    },
    mainEntityOfPage: `${siteUrl}/blog/${post.slug}`,
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <JsonLd data={articleJsonLd} />

      {/* Navigation */}
      <header className="border-b border-slate-200 bg-white sticky top-0 z-50">
        <nav className="container mx-auto flex items-center justify-between px-4 py-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center font-bold text-white text-sm">R</div>
            <span className="text-xl font-bold text-slate-900">ResuMatch AI</span>
          </Link>
          <Link href="/blog" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">
            ← All Articles
          </Link>
        </nav>
      </header>

      <article className="container mx-auto px-4 py-16 max-w-3xl">
        <div className="mb-8">
          <div className="flex items-center gap-3 text-xs font-medium text-slate-400 mb-4">
            <span className="px-2.5 py-1 bg-indigo-50 text-indigo-600 rounded-full font-bold uppercase tracking-wider">
              {post.category}
            </span>
            <span>{post.date}</span>
            <span>·</span>
            <span>{post.readTime}</span>
          </div>
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4 leading-tight">
            {post.title}
          </h1>
          <p className="text-xl text-slate-600">{post.description}</p>
        </div>

        <div className="prose prose-slate max-w-none">
          {post.sections.map((section, i) => (
            <div key={i} className="mb-8">
              {section.heading && (
                <h2 className="text-2xl font-bold text-slate-900 mb-3">{section.heading}</h2>
              )}
              {section.paragraphs.map((p, j) => (
                <p key={j} className="text-slate-700 leading-relaxed mb-4 text-lg">
                  {p}
                </p>
              ))}
            </div>
          ))}
        </div>

        <div className="mt-12 p-8 bg-indigo-600 rounded-2xl text-center">
          <h2 className="text-xl font-bold text-white mb-2">
            Ready to optimize your resume?
          </h2>
          <p className="text-indigo-100 mb-6">
            Get an instant ATS match score and tailored suggestions.
          </p>
          <Link
            href="/dashboard"
            className="inline-block bg-white text-indigo-600 px-6 py-3 rounded-xl font-bold hover:bg-indigo-50 transition-colors"
          >
            Start Free Analysis
          </Link>
        </div>
      </article>
    </main>
  );
}
