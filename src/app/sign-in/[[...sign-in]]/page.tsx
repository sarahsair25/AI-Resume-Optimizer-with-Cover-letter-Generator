"use client";

/**
 * Sign-In page using Clerk's <SignIn /> component
 */
import { SignIn } from "@clerk/nextjs";
import PageViewTracker from "@/components/PageViewTracker";

export default function SignInPage() {
  return (
    <>
      <PageViewTracker page="sign-in" />
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="w-full max-w-md px-4 py-12">
          <div className="mb-10 text-center">
            <div className="flex items-center justify-center gap-2 mb-6">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center font-black text-white text-xl">R</div>
              <span className="text-2xl font-black text-slate-900 tracking-tighter">ResuMatch <span className="text-indigo-600">AI</span></span>
            </div>
            <h1 className="text-2xl font-bold text-slate-900">Welcome Back</h1>
            <p className="mt-2 text-sm text-slate-600">
              Sign in to continue your optimization journey.
            </p>
          </div>
          <SignIn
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