"use client";

/**
 * Sign-Up page using Clerk's <SignUp /> component
 */
import { SignUp } from "@clerk/nextjs";
import PageViewTracker from "@/components/PageViewTracker";

export default function SignUpPage() {
  return (
    <>
      <PageViewTracker page="sign-up" />
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="w-full max-w-md px-4 py-12">
          <div className="mb-10 text-center">
            <div className="flex items-center justify-center gap-2 mb-6">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center font-black text-white text-xl">R</div>
              <span className="text-2xl font-black text-slate-900 tracking-tighter">ResuMatch <span className="text-indigo-600">AI</span></span>
            </div>
            <h1 className="text-2xl font-bold text-slate-900">
              Get Started for Free
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              Join thousands of job seekers landing more interviews.
            </p>
          </div>
          <SignUp
            appearance={{
              elements: {
                rootBox: "mx-auto",
                card: "shadow-xl rounded-2xl border border-gray-200",
              },
            }}
          />
        </div>
      </div>
    </>
  );
}