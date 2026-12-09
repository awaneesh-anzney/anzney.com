import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import type { ServiceDetailData } from "@/data/site-data";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { FeatureCard } from "@/components/FeatureCard";
import { ProcessSteps } from "@/components/ProcessSteps";
import { FAQAccordion } from "@/components/FAQAccordion";
import { CTABanner } from "@/components/CTABanner";
import { MotionSection } from "@/components/MotionSection";

interface ServiceDetailViewProps {
  service: ServiceDetailData;
}

export function ServiceDetailView({ service }: ServiceDetailViewProps) {
  return (
    <>
      <PageHero
        badge={service.badge}
        title={service.heroTitle}
        subtitle={service.heroSubtitle}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
        ctaLabel={`Discuss ${service.title}`}
        ctaHref={`/contact?service=${encodeURIComponent(service.title)}`}
      />

      {/* Visual & Key Benefits */}
      <section
        aria-labelledby="service-benefits-heading"
        className="section-padding bg-background"
      >
        <div className="container-main">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-border bg-surface-soft p-2.5 shadow-sm sm:p-3">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-xl">
                  {/* Required image: {service.heroImageNote} */}
                  <Image
                    src={service.heroImage}
                    alt={service.heroImageAlt}
                    width={960}
                    height={640}
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 480px"
                    className="h-full w-full rounded-xl object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <SectionHeading
                id="service-benefits-heading"
                eyebrow="Why Anzney"
                title="Built for Reliability, Speed, and Scale"
                accentWord="Scale"
                align="left"
              />
              <MotionSection className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {service.benefits.map((benefit) => (
                  <FeatureCard
                    key={benefit.title}
                    title={benefit.title}
                    description={benefit.description}
                    iconName={benefit.iconName}
                  />
                ))}
              </MotionSection>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section
        aria-labelledby="service-stack-heading"
        className="section-padding border-y border-border bg-surface-soft"
      >
        <div className="container-main">
          <SectionHeading
            id="service-stack-heading"
            eyebrow="Technology Stack"
            title="Modern Tools & Proven Frameworks"
            accentWord="Proven"
            description="We select battle-tested technologies tailored to your team's long-term maintainability and regional compliance."
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {service.techStack.map((tech) => (
              <div
                key={tech.name}
                className="brand-card flex items-start gap-3 p-5"
              >
                <CheckCircle2
                  className="mt-0.5 size-5 shrink-0 text-brand"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="font-heading text-base font-bold text-heading">
                    {tech.name}
                  </p>
                  <p className="text-xs font-medium text-muted-text">
                    {tech.category}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section
        aria-labelledby="service-process-heading"
        className="section-padding bg-background"
      >
        <div className="container-main">
          <SectionHeading
            id="service-process-heading"
            eyebrow="How We Deliver"
            title="A Predictable Four-Stage Delivery Cadence"
            accentWord="Predictable"
          />
          <ProcessSteps steps={service.process} columns={4} />
        </div>
      </section>

      {/* FAQs */}
      <section
        aria-labelledby="service-faq-heading"
        className="section-padding border-t border-border bg-surface-soft"
      >
        <div className="container-main max-w-4xl">
          <SectionHeading
            id="service-faq-heading"
            eyebrow="Questions Answered"
            title="Frequently Asked Questions"
            accentWord="Questions"
          />
          <FAQAccordion items={service.faqs} />
          <div className="mt-8 flex justify-center sm:mt-10">
            <Link
              href={`/contact?service=${encodeURIComponent(service.title)}`}
              className="btn-primary-pill min-h-[48px] w-full sm:w-auto"
            >
              <span>Request a Tailored Proposal</span>
              <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
