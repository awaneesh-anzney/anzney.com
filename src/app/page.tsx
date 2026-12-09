import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  HOME_FAQS,
  SERVICES_OVERVIEW,
  SITE_INFO,
  WHY_CHOOSE_US,
} from "@/data/site-data";
import { buildFAQSchema, buildPageMetadata, SITE_URL } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Hero } from "@/components/Hero";
import { ClientLogos } from "@/components/ClientLogos";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { FeatureCard } from "@/components/FeatureCard";
import { ProcessSteps } from "@/components/ProcessSteps";
import { StatsCounter } from "@/components/StatsCounter";
import { TestimonialCarousel } from "@/components/TestimonialCarousel";
import { FAQAccordion } from "@/components/FAQAccordion";
import { CTABanner } from "@/components/CTABanner";
import { MotionSection } from "@/components/MotionSection";
import { TechStackShowcase } from "@/components/TechStackShowcase";

export const metadata: Metadata = buildPageMetadata({
  title: "Anzney Technovation | AI-First IT & Web Solutions",
  description:
    "Web development, dedicated developers, DevOps, and digital marketing for global enterprises in India, Saudi Arabia, and the UAE.",
  path: "/",
  keywords: [
    "Anzney Technovation",
    "Web Development Company India UAE Saudi Arabia",
    "Dedicated Developers",
    "DevOps Services",
    "Digital Marketing Agency",
    "AI Software Engineering",
  ],
  includeHreflang: true,
});

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_INFO.name,
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo.png`,
  description:
    "Global IT engineering partner providing web development, dedicated developers, DevOps, AI automation, and digital marketing across India, Saudi Arabia, and the UAE.",
  areaServed: ["India", "United Arab Emirates", "Saudi Arabia", "Worldwide"],
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "sales",
      email: SITE_INFO.email,
      telephone: SITE_INFO.phone,
      availableLanguage: ["English", "Arabic", "Hindi"],
    },
  ],
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE_INFO.name,
  url: SITE_URL,
  image: `${SITE_URL}/images/hero-visual.jpg`,
  telephone: SITE_INFO.phone,
  email: SITE_INFO.email,
  priceRange: "$$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "[ADDRESS]",
    addressLocality: "Bengaluru / Dubai / Riyadh",
    addressCountry: "IN",
  },
  areaServed: [
    { "@type": "Country", name: "India" },
    { "@type": "Country", name: "United Arab Emirates" },
    { "@type": "Country", name: "Saudi Arabia" },
  ],
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={organizationSchema} />
      <JsonLd data={localBusinessSchema} />
      <JsonLd data={buildFAQSchema(HOME_FAQS)} />

      {/* 1. Hero */}
      <Hero />

      {/* 2. Trusted-by Client Logos */}
      <ClientLogos />

      {/* 3. Services Overview Grid (6 cards) */}
      <section
        aria-labelledby="services-overview-heading"
        className="section-padding bg-background"
      >
        <div className="container-main">
          <SectionHeading
            id="services-overview-heading"
            eyebrow="Our Capabilities"
            title="Engineering & Growth Services Built for Modern Enterprises"
            accentWord="Modern"
            description="From custom Next.js platforms and embedded engineering pods to resilient DevOps and conversion-focused marketing."
          />

          <MotionSection className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES_OVERVIEW.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </MotionSection>

          <div className="mt-8 flex justify-center sm:mt-10">
            <Link
              href="/services"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-sm font-heading text-sm font-semibold text-brand-dark transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              <span>View detailed capabilities &amp; tech stack</span>
              <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us (4 features) */}
      <section
        aria-labelledby="why-choose-heading"
        className="section-padding border-y border-border bg-surface-soft"
      >
        <div className="container-main">
          <SectionHeading
            id="why-choose-heading"
            eyebrow="Why Anzney Technovation"
            title="Designed for Long-Term Velocity, Not Short-Term Fixes"
            accentWord="Long-Term"
            description="Clients in India, the UAE, and Saudi Arabia rely on us when architectural quality and predictable delivery matter."
          />

          <MotionSection className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_US.map((feature, idx) => (
              <FeatureCard
                key={feature.title}
                title={feature.title}
                description={feature.description}
                iconName={feature.iconName}
                indexLabel={`0${idx + 1}`}
              />
            ))}
          </MotionSection>
        </div>
      </section>

      {/* Technology Ecosystem */}
      <TechStackShowcase />

      {/* 5. Process / Workflow Steps */}
      <section
        aria-labelledby="process-heading"
        className="section-padding bg-surface-soft"
      >
        <div className="container-main">
          <SectionHeading
            id="process-heading"
            eyebrow="Delivery Process"
            title="Five Clear Stages From Idea to Resilient Production"
            accentWord="Resilient"
            description="Every engagement follows a disciplined, transparent engineering lifecycle with weekly working software."
          />
          <ProcessSteps />
        </div>
      </section>

      {/* 6. Stats Counter Section */}
      <section
        aria-labelledby="stats-heading"
        className="section-padding bg-dark-surface text-white"
      >
        <div className="container-main">
          <div className="mb-8 max-w-2xl sm:mb-12">
            <span className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3.5 py-1 font-heading text-xs font-semibold uppercase tracking-wider text-brand-light">
              Proven Impact
            </span>
            <h2
              id="stats-heading"
              className="mt-3 font-heading text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl"
            >
              Measurable Outcomes Across{" "}
              <span className="text-brand">Three Regions</span>
            </h2>
            <p className="mt-3 max-w-prose text-base leading-relaxed text-white/75">
              Consistent delivery metrics backed by senior leadership, automated
              QA, and dedicated regional account support.
            </p>
          </div>
          <StatsCounter />
        </div>
      </section>

      {/* 7. Testimonials Carousel */}
      <section
        aria-labelledby="testimonials-heading"
        className="section-padding bg-surface-soft"
      >
        <div className="container-main">
          <SectionHeading
            id="testimonials-heading"
            eyebrow="Client Stories"
            title="What Technology Leaders Say About Working With Us"
            accentWord="Technology Leaders"
          />
          <TestimonialCarousel />
        </div>
      </section>

      {/* 8. FAQ Accordion */}
      <section
        aria-labelledby="home-faq-heading"
        className="section-padding border-t border-border bg-background"
      >
        <div className="container-main max-w-4xl">
          <SectionHeading
            id="home-faq-heading"
            eyebrow="Frequently Asked Questions"
            title="Everything You Need to Know Before Kickoff"
            accentWord="Kickoff"
          />
          <FAQAccordion items={HOME_FAQS} />
        </div>
      </section>

      {/* 9. Final CTA Banner */}
      <CTABanner />
    </>
  );
}
