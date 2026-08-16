/**
 * Reusable JSON-LD structured data component.
 * Renders a `<script type="application/ld+json">` block for rich search results.
 *
 * Usable from both server and client components (no hooks or browser APIs).
 */
export function JsonLd({ data }: { data: Record<string, any> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/**
 * Organization + WebSite structured data for the brand.
 */
export function organizationJsonLd(siteUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "ResuMatch AI",
    url: siteUrl,
    logo: `${siteUrl}/opengraph-image`,
    sameAs: [],
    description:
      "AI-powered resume optimization and cover letter generation that helps job seekers bypass ATS and land more interviews.",
  };
}

/**
 * SoftwareApplication structured data describing the product.
 */
export function softwareApplicationJsonLd(siteUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "ResuMatch AI",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: siteUrl,
    description:
      "Data-driven resume optimization, ATS keyword matching, and AI-tailored cover letters.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      description: "Free tier with initial match score and keyword suggestions.",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      ratingCount: "120",
    },
  };
}

export default JsonLd;
