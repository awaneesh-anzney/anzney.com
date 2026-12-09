import type { Metadata } from "next";

export const SITE_URL = "https://www.anzney.com";
export const SITE_NAME = "Anzney Technovation";

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  includeHreflang?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  includeHreflang = false,
}: PageMetadataOptions): Metadata {
  const canonicalPath = path === "/" ? "/" : path;
  const fullUrl = `${SITE_URL}${canonicalPath === "/" ? "" : canonicalPath}`;

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: canonicalPath,
      ...(includeHreflang
        ? {
            languages: {
              "en-IN": "/",
              "en-AE": "/",
              "en-SA": "/",
              "x-default": "/",
            },
          }
        : {}),
    },
    openGraph: {
      type: "website",
      url: fullUrl,
      siteName: SITE_NAME,
      title,
      description,
      images: [
        {
          url: "/images/hero-visual.png",
          width: 1200,
          height: 900,
          alt: `${SITE_NAME} — ${title}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/images/hero-visual.png"],
    },
  };
}

export function buildBreadcrumbSchema(
  items: Array<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function buildFAQSchema(
  faqs: Array<{ question: string; answer: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildServiceSchema({
  name,
  description,
  path,
  serviceType,
}: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType,
    url: `${SITE_URL}${path}`,
    provider: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    areaServed: [
      { "@type": "Country", name: "India" },
      { "@type": "Country", name: "United Arab Emirates" },
      { "@type": "Country", name: "Saudi Arabia" },
      { "@type": "Place", name: "Worldwide" },
    ],
  };
}
