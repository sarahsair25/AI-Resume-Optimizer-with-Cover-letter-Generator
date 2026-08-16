import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "@/lib/blog-posts";
import { JsonLd } from "@/components/JsonLd";

const siteUrl = process.env.NEXT_PUBLIC_APP_URL || "https://resumatch.ai";

export const metadata: Metadata = {
  title: "Career Advice & Resume Tips | ResuMatch AI Blog",
  description:
    "Actionable advice on beating applicant tracking systems, writing impactful resumes, and using AI to land more interviews.",
  openGraph: {
    title: "Career Advice & Resume Tips | ResuMatch AI Blog",
    description:
      "Actionable advice on beating applicant tracking systems, writing impactful resumes, and using AI to land more interviews.",
    type: "website",
    url: `${siteUrl}/blog`,
  },
};

export default function BlogPage() {
  const blogJsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "ResuMatch AI Career Advice",
    url: `${siteUrl}/blog`,
    description:
      "Actionable advice on beating applicant tracking systems and landing more interviews.",
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <JsonLd data={blogJsonLd} />

      {/* Navigation */}
      <header className="border-b border-slate-200 bg-white sticky top-0 z-50">
        <nav className="container mx-auto flex items-center justify-between px-4 py-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center font-bold text-white text-sm">R</div>
            <span className="text-xl font-bold text-slate-900">ResuMatch AI</span>
          </Link>
          <Link
            href="/dashboard"
            className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-indigo-700 transition-all shadow-md shadow-indigo-100"
          >
            Get Started
          </Link>
        </nav>
      </header>

      <section className="container mx-auto px-4 py-16 max-w-4xl">
        <div className="mb-12 text-center">
          <h1 className="text-sm font-bold text-indigo-600 uppercase tracking-widest mb-3">Career Advice</h1>
          <h2 className="text-4xl font-extrabold text-slate-900 mb-4">
            Land more interviews
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Practical, no-fluff guidance on resumes, ATS, cover letters, and job search strategy.
          </p>
        </div>

        <div className="space-y-6">
          {blogPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="block bg-white rounded-2xl border border-slate-200 p-8 shadow-sm hover:border-indigo-300 hover:shadow-md transition-all"
            >
              <div className="flex items-center gap-3 text-xs font-medium text-slate-400 mb-3">
                <span className="px-2.5 py-1 bg-indigo-50 text-indigo-600 rounded-full font-bold uppercase tracking-wider">
                  {post.category}
                </span>
                <span>{post.date}</span>
                <span>·</span>
                <span>{post.readTime}</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{post.title}</h3>
              <p className="text-slate-600">{post.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
