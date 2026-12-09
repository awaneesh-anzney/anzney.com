import type { Metadata } from "next";
import Image from "next/image";
import { Award, CheckCircle2, Compass, Eye, Globe, ShieldCheck } from "lucide-react";
import { CORE_VALUES, LEADERSHIP_TEAM, OFFICES } from "@/data/site-data";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { CTABanner } from "@/components/CTABanner";
import { MotionSection } from "@/components/MotionSection";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us | Anzney Technovation",
  description:
    "Learn about Anzney Technovation—our story, leadership, values, and active IT delivery across India, Saudi Arabia, and the UAE.",
  path: "/about",
  keywords: [
    "About Anzney Technovation",
    "IT Company India UAE Saudi Arabia",
    "AI Software Engineering Leadership",
  ],
});

const CERTIFICATIONS = [
  {
    name: "Cloud Architecture Practice",
    detail: "AWS & Azure Certified Solutions Specialists",
  },
  {
    name: "Security-First SDLC",
    detail: "OWASP & ISO-27001 Aligned Delivery Controls",
  },
  {
    name: "Modern Web Standards",
    detail: "Next.js, TypeScript & WCAG AA Accessibility",
  },
  {
    name: "Agile & DevOps Maturity",
    detail: "Automated CI/CD, Terraform & SRE Governance",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />

      <PageHero
        badge="Our Story"
        title="Engineering Digital Foundations That Last"
        accentWord="Last"
        subtitle="Anzney Technovation unites senior software architects, cloud engineers, and growth strategists to help businesses across India, the UAE, Saudi Arabia, and global markets modernize with confidence."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About" },
        ]}
        ctaLabel="Work With Our Team"
      />

      {/* Company Story */}
      <section aria-labelledby="company-story-heading" className="section-padding bg-background">
        <div className="container-main">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-border bg-surface-soft p-2.5 shadow-sm sm:p-3">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-xl">
                  {/* Required image: Editorial photo of Anzney Technovation leadership and engineers collaborating in a modern studio (1000x750) */}
                  <Image
                    src="/images/about/story.webp"
                    alt="Anzney Technovation engineers collaborating during an architecture review"
                    width={1000}
                    height={750}
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 540px"
                    className="h-full w-full rounded-xl object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <SectionHeading
                id="company-story-heading"
                eyebrow="Who We Are"
                title="Built to Bridge Engineering Depth and Business Clarity"
                accentWord="Clarity"
                align="left"
              />
              <div className="space-y-4 text-base leading-relaxed text-body">
                <p className="max-w-prose">
                  We founded Anzney Technovation to solve a frustration shared by
                  CTOs and founders worldwide: agencies often over-promise on
                  aesthetics while cutting corners on architecture, security, and
                  long-term maintainability.
                </p>
                <p className="max-w-prose">
                  Our teams work as an extension of yours—combining modern
                  TypeScript and Next.js engineering, dedicated developer pods,
                  automated DevOps pipelines, and practical AI integration.
                  Today, we actively support high-growth businesses and
                  enterprises across India, Saudi Arabia, and the United Arab
                  Emirates.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section
        aria-labelledby="mission-vision-heading"
        className="section-padding border-y border-border bg-surface-soft"
      >
        <div className="container-main">
          <h2 id="mission-vision-heading" className="sr-only">
            Mission and Vision
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <article className="brand-card p-6 sm:p-8">
              <div className="mb-4 inline-flex size-12 items-center justify-center rounded-xl bg-brand-light text-brand-dark">
                <Compass className="size-6" aria-hidden="true" />
              </div>
              <h3 className="font-heading text-lg font-bold text-heading sm:text-xl">
                Our Mission
              </h3>
              <p className="mt-3 max-w-prose text-base leading-relaxed text-body">
                Empower organizations worldwide to ship reliable, AI-ready
                digital products faster—through transparent engineering squads,
                clean architecture, and measurable growth execution.
              </p>
            </article>

            <article className="brand-card p-6 sm:p-8">
              <div className="mb-4 inline-flex size-12 items-center justify-center rounded-xl bg-brand-light text-brand-dark">
                <Eye className="size-6" aria-hidden="true" />
              </div>
              <h3 className="font-heading text-lg font-bold text-heading sm:text-xl">
                Our Vision
              </h3>
              <p className="mt-3 max-w-prose text-base leading-relaxed text-body">
                To be the most trusted cross-border technology partner linking
                engineering excellence in India with ambitious digital
                transformation across the Middle East and global markets.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section aria-labelledby="core-values-heading" className="section-padding bg-background">
        <div className="container-main">
          <SectionHeading
            id="core-values-heading"
            eyebrow="Core Values"
            title="Principles That Guide Every Sprint"
            accentWord="Every Sprint"
          />
          <MotionSection className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((val, idx) => (
              <div key={val.title} className="brand-card p-5 sm:p-6">
                <span className="font-heading text-sm font-extrabold text-brand">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 font-heading text-lg font-bold text-heading sm:text-xl">
                  {val.title}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-body">
                  {val.description}
                </p>
              </div>
            ))}
          </MotionSection>
        </div>
      </section>

      {/* Leadership Team */}
      <section
        aria-labelledby="leadership-heading"
        className="section-padding border-y border-border bg-surface-soft"
      >
        <div className="container-main">
          <SectionHeading
            id="leadership-heading"
            eyebrow="Leadership"
            title="Senior Leaders Behind Every Delivery"
            accentWord="Senior Leaders"
            description="Placeholder leadership profiles—replace names and studio portraits before launch."
          />

          <MotionSection className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {LEADERSHIP_TEAM.map((member) => (
              <article key={member.role} className="brand-card overflow-hidden">
                <div className="aspect-[5/6] w-full overflow-hidden border-b border-border bg-background">
                  {/* Required image: {member.imageNote} */}
                  <Image
                    src={member.image}
                    alt={member.imageAlt}
                    width={600}
                    height={720}
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-5 sm:p-6">
                  <h3 className="font-heading text-lg font-bold text-heading sm:text-xl">
                    {member.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-brand-dark">
                    {member.role}
                  </p>
                  <p className="mt-3 text-base leading-relaxed text-body">
                    {member.bio}
                  </p>
                </div>
              </article>
            ))}
          </MotionSection>
        </div>
      </section>

      {/* Global Presence */}
      <section aria-labelledby="global-presence-heading" className="section-padding bg-background">
        <div className="container-main">
          <SectionHeading
            id="global-presence-heading"
            eyebrow="Global Footprint"
            title="Active Client Delivery in India, UAE & Saudi Arabia"
            accentWord="India, UAE & Saudi Arabia"
            description="Structured time-zone overlap and local business understanding across South Asia and the GCC."
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {OFFICES.map((office) => (
              <article key={office.country} className="brand-card p-5 sm:p-6">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="default">{office.badge}</Badge>
                  <Globe className="size-5 text-brand" aria-hidden="true" />
                </div>
                <h3 className="font-heading text-lg font-bold text-heading sm:text-xl">
                  {office.country}
                </h3>
                <p className="mt-1 text-sm font-semibold text-brand-dark">
                  {office.city}
                </p>
                <p className="mt-3 break-words text-base leading-relaxed text-body">
                  {office.address}
                </p>
                <p className="mt-2 text-xs font-medium text-muted-text">
                  {office.hours}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications & Partners */}
      <section
        aria-labelledby="certifications-heading"
        className="section-padding border-t border-border bg-surface-soft"
      >
        <div className="container-main">
          <SectionHeading
            id="certifications-heading"
            eyebrow="Standards & Partners"
            title="Engineering Credentials & Partner Ecosystem"
            accentWord="Credentials"
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CERTIFICATIONS.map((cert, idx) => (
              <div key={cert.name} className="brand-card flex flex-col gap-3 p-5 sm:p-6">
                <div className="inline-flex size-10 items-center justify-center rounded-xl bg-brand-light text-brand-dark">
                  {idx % 2 === 0 ? (
                    <Award className="size-5" aria-hidden="true" />
                  ) : (
                    <ShieldCheck className="size-5" aria-hidden="true" />
                  )}
                </div>
                <h3 className="font-heading text-lg font-bold text-heading sm:text-xl">
                  {cert.name}
                </h3>
                <p className="flex items-start gap-2 text-base leading-relaxed text-body">
                  <CheckCircle2
                    className="mt-1 size-4 shrink-0 text-brand"
                    aria-hidden="true"
                  />
                  <span>{cert.detail}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
