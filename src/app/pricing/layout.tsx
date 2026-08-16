import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing | ResuMatch AI",
  description:
    "Choose the ResuMatch AI plan that fits your job search. Free ATS match score, $19/mo subscription for unlimited optimizations, or $5 pay-per-credit.",
  openGraph: {
    title: "Pricing | ResuMatch AI",
    description:
      "Choose the ResuMatch AI plan that fits your job search. Free ATS match score, $19/mo subscription for unlimited optimizations, or $5 pay-per-credit.",
    type: "website",
  },
};

export default function PricingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
