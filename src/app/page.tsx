import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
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
import { MotionItem, MotionSection, MotionStagger } from "@/components/MotionSection";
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
  image: `${SITE_URL}/images/hero-visual.png`,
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

      {/* 1. Split Hero with PNG Technology Visual */}
      <Hero />

      {/* 2. Trusted-by Client Logos */}
      <ClientLogos />

      {/* 3. Services Overview Grid (6 PNG-illustrated cards) */}
      <section
        aria-labelledby="services-overview-heading"
        className="section-padding bg-background"
      >
        <div className="container-main">
          <SectionHeading
            id="services-overview-heading"
            eyebrow="Core Capabilities"
            title="End-to-End Engineering & Growth Solutions"
            accentWord="Growth"
            description="Ship faster with custom Next.js web platforms, embedded senior developers, automated DevOps infrastructure, and ROI-driven digital marketing."
          />

          <MotionStagger className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES_OVERVIEW.map((service) => (
              <MotionItem key={service.id} className="h-full">
                <ServiceCard service={service} />
              </MotionItem>
            ))}
          </MotionStagger>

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

      {/* 4. Asymmetric Split: Why Choose Us + PNG Architecture Showcase */}
      <section
        aria-labelledby="why-choose-heading"
        className="section-padding border-y border-border bg-surface-soft"
      >
        <div className="container-main">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Editorial + PNG Showcase */}
            <MotionSection className="flex flex-col gap-5 lg:col-span-5">
              <SectionHeading
                id="why-choose-heading"
                eyebrow="The Anzney Advantage"
                title="Built for Long-Term Velocity, Not Short-Term Patches"
                accentWord="Long-Term"
                description="Technology leaders across India, the UAE, and Saudi Arabia rely on Anzney when architectural rigor, security, and sprint predictability matter."
                align="left"
                className="mb-0 sm:mb-2"
              />

              <div className="overflow-hidden rounded-2xl border border-border bg-background p-2.5 shadow-sm">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-border bg-surface-soft">
                  <Image
                    src="/images/tech-showcase.png"
                    alt="Anzney Technovation engineering architecture, telemetry charts, and AI service nodes"
                    width={1200}
                    height={900}
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="h-full w-full rounded-xl object-cover"
                  />
                </div>
              </div>

              <div>
                <Link
                  href="/about"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-sm font-heading text-sm font-semibold text-brand-dark transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                >
                  <span>Meet our leadership &amp; global hubs</span>
                  <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </MotionSection>

            {/* Right 2x2 Feature Cards */}
            <MotionStagger className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
              {WHY_CHOOSE_US.map((feature, idx) => (
                <MotionItem key={feature.title} className="h-full">
                  <FeatureCard
                    title={feature.title}
                    description={feature.description}
                    iconName={feature.iconName}
                    indexLabel={`0${idx + 1}`}
                    className="h-full"
                  />
                </MotionItem>
              ))}
            </MotionStagger>
          </div>
        </div>
      </section>

      {/* 5. Interactive Technology Ecosystem */}
      <TechStackShowcase />

      {/* 6. Connected Delivery Process */}
      <section
        aria-labelledby="process-heading"
        className="section-padding bg-surface-soft"
      >
        <div className="container-main">
          <SectionHeading
            id="process-heading"
            eyebrow="How We Ship"
            title="Five Transparent Stages From Discovery to Scale"
            accentWord="Scale"
            description="Predictable two-week sprints, automated CI/CD gates, and weekly demos keep every stakeholder aligned."
          />
          <ProcessSteps />
        </div>
      </section>

      {/* 7. Stats Counter Section */}
      <section
        aria-labelledby="stats-heading"
        className="section-padding bg-dark-surface text-white"
      >
        <div className="container-main">
          <div className="mb-8 max-w-2xl sm:mb-10">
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

      {/* 8. Testimonials Carousel */}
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
          <MotionSection>
            <TestimonialCarousel />
          </MotionSection>
        </div>
      </section>

      {/* 9. Two-Column Editorial FAQ Split */}
      <section
        aria-labelledby="home-faq-heading"
        className="section-padding border-t border-border bg-background"
      >
        <div className="container-main">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col items-start gap-5 lg:col-span-4">
              <SectionHeading
                id="home-faq-heading"
                eyebrow="FAQ"
                title="Answers Before Kickoff"
                accentWord="Kickoff"
                description="Common questions on regional coverage, onboarding speed, Arabic RTL support, and IP ownership."
                align="left"
                className="mb-0 sm:mb-2"
              />
              <div className="brand-card w-full bg-surface-soft p-5">
                <p className="font-heading text-sm font-bold text-heading">
                  Have a specific architecture question?
                </p>
                <p className="mt-1 text-sm text-body">
                  Speak directly with a solution architect across IST, GST, or
                  AST hours.
                </p>
                <Link
                  href="/contact"
                  className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 font-heading text-sm font-semibold text-brand-dark hover:text-brand"
                >
                  <span>Ask our team</span>
                  <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <MotionSection className="lg:col-span-8">
              <FAQAccordion items={HOME_FAQS} />
            </MotionSection>
          </div>
        </div>
      </section>

      {/* 10. Final CTA Banner */}
      <CTABanner />
    </>
  );
}
