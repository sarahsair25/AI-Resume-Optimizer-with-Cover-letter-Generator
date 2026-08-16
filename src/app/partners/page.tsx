import React from 'react';
import Link from 'next/link';
import { Target, Users, BarChart3, CheckCircle2, ArrowRight, Mail } from 'lucide-react';
import { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';

const siteUrl = process.env.NEXT_PUBLIC_APP_URL || "https://resumatch.ai";

export const metadata: Metadata = {
  title: 'ResuMatch AI for Career Coaches & Bootcamps',
  description: 'Scale your career coaching business with AI-powered resume optimization for your clients.',
  openGraph: {
    title: 'ResuMatch AI for Career Coaches & Bootcamps',
    description: 'Scale your career coaching business with AI-powered resume optimization for your clients.',
    type: 'website',
    url: `${siteUrl}/partners`,
  },
};

export default function PartnersPage() {
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "ResuMatch AI for Career Coaches & Bootcamps",
    serviceType: "AI resume optimization platform",
    description:
      "Scale your career coaching business with AI-powered resume optimization for your clients.",
    provider: { "@type": "Organization", name: "ResuMatch AI", url: siteUrl },
    url: `${siteUrl}/partners`,
  };

  return (
    <main className="min-h-screen bg-white">
      <JsonLd data={serviceJsonLd} />
      {/* Navigation */}
      <header className="border-b border-gray-100 sticky top-0 bg-white/80 backdrop-blur-md z-50">
        <nav className="container mx-auto flex items-center justify-between px-4 py-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center font-bold text-white">R</div>
            <span className="text-xl font-bold text-slate-900">ResuMatch AI</span>
          </Link>
          <div className="flex items-center gap-6">
            <Link href="/" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Back to Site</Link>
            <Link href="#contact" className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-indigo-700 transition-all shadow-md shadow-indigo-100">
              Apply Now
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative py-24 lg:py-32 overflow-hidden bg-slate-50">
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-100 rounded-full blur-3xl opacity-30"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="inline-flex items-center px-4 py-1.5 mb-6 rounded-full bg-indigo-600 text-white text-sm font-bold uppercase tracking-widest">
            Partnership Program
          </div>
          <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 mb-8 max-w-4xl mx-auto leading-tight">
            Empower Your Clients with <span className="text-indigo-600">AI-Powered Optimization</span>
          </h1>
          <p className="text-xl lg:text-2xl text-slate-600 mb-12 max-w-2xl mx-auto leading-relaxed">
            ResuMatch AI helps Career Coaches and Bootcamps scale their services, improve placement rates, and provide data-driven resume feedback at scale.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link href="#contact" className="px-10 py-5 bg-indigo-600 text-white font-bold rounded-xl shadow-xl shadow-indigo-200 hover:bg-indigo-700 transition-all text-lg">
              Partner With Us
            </Link>
            <Link href="#features" className="px-10 py-5 bg-white text-slate-700 font-bold rounded-xl border border-slate-200 hover:border-indigo-600 hover:text-indigo-600 transition-all text-lg">
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section id="features" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-indigo-600 font-bold uppercase tracking-widest text-sm mb-3">Why Partner?</h2>
            <h3 className="text-4xl font-bold text-slate-900 mb-4">Value for Coaches & Bootcamps</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                title: "Scale Your Feedback",
                description: "Stop spending hours manually reviewing resumes. Let our AI handle the keyword matching and basic formatting checks so you can focus on high-level strategy.",
                icon: <BarChart3 className="w-12 h-12 text-indigo-600" />
              },
              {
                title: "Increase Placement Rates",
                description: "Ensure your students and clients bypass ATS filters with ease. Our data-driven optimizations lead to more interviews and faster hires.",
                icon: <Target className="w-12 h-12 text-indigo-600" />
              },
              {
                title: "Branded Dashboard",
                description: "Offer a premium, tech-forward experience to your clients. Gain visibility into their progress and provide targeted interventions when needed.",
                icon: <Users className="w-12 h-12 text-indigo-600" />
              }
            ].map((benefit, i) => (
              <div key={i} className="flex flex-col items-center text-center p-8 rounded-3xl bg-slate-50 hover:bg-white hover:shadow-xl transition-all border border-transparent hover:border-slate-100">
                <div className="mb-6">{benefit.icon}</div>
                <h4 className="text-2xl font-bold text-slate-900 mb-4">{benefit.title}</h4>
                <p className="text-slate-600 leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Program Details */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-indigo-400 font-bold uppercase tracking-widest text-sm mb-3">The Program</h2>
              <h3 className="text-4xl lg:text-5xl font-bold mb-8">Flexible Partnership Tiers</h3>
              <div className="space-y-6">
                {[
                  { title: "Affiliate Partner", desc: "Earn commissions for every client you refer to ResuMatch AI." },
                  { title: "Bulk Licensing", desc: "Purchase credits or subscriptions at a discount to provide as a benefit to your students." },
                  { title: "White-Label Integration", desc: "Embed our optimization engine directly into your own platform (Enterprise only)." }
                ].map((tier, i) => (
                  <div key={i} className="flex items-start gap-4 p-6 bg-slate-800 rounded-2xl border border-slate-700">
                    <CheckCircle2 className="text-emerald-400 flex-shrink-0" />
                    <div>
                      <h4 className="font-bold text-xl mb-1">{tier.title}</h4>
                      <p className="text-slate-400">{tier.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white text-slate-900 p-10 rounded-3xl shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-full -mr-16 -mt-16"></div>
              <h4 className="text-3xl font-extrabold mb-6">Ready to scale?</h4>
              <p className="text-slate-600 mb-8 font-medium">Join 50+ partners already using ResuMatch AI to help their clients succeed.</p>
              
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1 uppercase tracking-wide">Organization Name</label>
                  <input type="text" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="Career Coaching Inc." />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1 uppercase tracking-wide">Work Email</label>
                  <input type="email" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="you@company.com" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1 uppercase tracking-wide">Interest</label>
                  <select className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none">
                    <option>Career Coach</option>
                    <option>Bootcamp</option>
                    <option>University</option>
                    <option>Other</option>
                  </select>
                </div>
                <button type="submit" className="w-full py-4 bg-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all flex items-center justify-center gap-2">
                  Send Inquiry <ArrowRight size={20} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100 py-12 bg-white">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-6 h-6 bg-indigo-600 rounded flex items-center justify-center font-bold text-white text-xs">R</div>
            <span className="text-lg font-bold text-slate-900">ResuMatch AI</span>
          </div>
          <p className="text-slate-400 text-xs uppercase tracking-widest font-bold">Partnership Program</p>
        </div>
      </footer>
    </main>
  );
}
