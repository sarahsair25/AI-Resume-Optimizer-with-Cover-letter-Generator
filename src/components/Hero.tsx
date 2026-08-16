import React from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';

/**
 * Hero component for the landing page.
 * Features a strong headline, sub-headline, and primary CTA.
 */
export const Hero: React.FC = () => {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden bg-white">
      {/* Background decoration */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-50 rounded-full blur-3xl opacity-60"></div>
        <div className="absolute top-1/2 -right-24 w-64 h-64 bg-sky-50 rounded-full blur-3xl opacity-60"></div>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center px-4 py-1.5 mb-8 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-sm font-bold tracking-wide uppercase">
            <Sparkles className="w-4 h-4 mr-2 text-indigo-600" />
            AI-Powered Career Accelerator
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 tracking-tight mb-8 leading-[1.1]">
            Stop Applying. Start <span className="text-indigo-600 relative inline-block">
              Getting Hired.
              <svg className="absolute -bottom-2 left-0 w-full h-3 text-indigo-200" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="6" fill="none" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          
          <p className="text-xl lg:text-2xl text-slate-600 mb-12 leading-relaxed max-w-3xl mx-auto">
            Bypass automated filters with data-driven resume optimization. ResuMatch AI gives you the exact keywords and impact-focused rewrites needed to land more interviews.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center gap-5">
            <Link 
              href="/dashboard"
              className="w-full sm:w-auto px-10 py-5 bg-indigo-600 text-white font-black rounded-2xl shadow-2xl shadow-indigo-200 hover:bg-indigo-700 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2"
            >
              Optimize Your Resume Free
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link 
              href="#how-it-works"
              className="w-full sm:w-auto px-10 py-5 bg-white text-slate-700 font-bold rounded-2xl border-2 border-slate-100 hover:border-indigo-600 hover:text-indigo-600 hover:-translate-y-1 transition-all duration-300"
            >
              See the Demo
            </Link>
          </div>

          <div className="mt-20 pt-10 border-t border-slate-100 flex flex-col items-center gap-8">
            <span className="font-bold text-[10px] text-slate-400 uppercase tracking-[0.3em]">Success Stories at Top Companies</span>
            <div className="flex flex-wrap justify-center items-center gap-10 lg:gap-16 opacity-30 grayscale saturate-0 contrast-150">
              <div className="text-2xl font-black tracking-tighter">GOOGLE</div>
              <div className="text-2xl font-black tracking-tighter">AMAZON</div>
              <div className="text-2xl font-black tracking-tighter">STRIPE</div>
              <div className="text-2xl font-black tracking-tighter">NETFLIX</div>
              <div className="text-2xl font-black tracking-tighter">AIRBNB</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom Grid Overlay */}
      <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-slate-50 to-transparent pointer-events-none opacity-40"></div>
    </section>
  );
};

export default Hero;
