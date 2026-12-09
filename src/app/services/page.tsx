import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SERVICES_OVERVIEW } from "@/data/site-data";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { ProcessSteps } from "@/components/ProcessSteps";
import { CTABanner } from "@/components/CTABanner";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = buildPageMetadata({
  title: "IT Services & AI Solutions | Anzney Technovation",
  description:
    "Explore web development, dedicated developers, DevOps engineering, and digital marketing services from Anzney Technovation.",
  path: "/services",
  keywords: [
    "IT Services India UAE Saudi Arabia",
    "Web Development",
    "Dedicated Developers",
    "DevOps Consulting",
    "Digital Marketing",
  ],
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />

      <PageHero
        badge="Our Services"
        title="Full-Lifecycle Engineering, Cloud & Growth Services"
        accentWord="Growth"
        subtitle="Whether you need a high-converting web platform, a dedicated squad of senior developers, automated DevOps pipelines, or ROI-focused digital marketing, we deliver with clarity."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services" },
        ]}
        ctaLabel="Get a Custom Quote"
      />

      {/* Quick Anchor Navigation */}
      <div className="border-b border-border bg-background py-4">
        <div className="container-main">
          <nav
            aria-label="Services quick navigation"
            className="flex flex-wrap items-center gap-2"
          >
            {SERVICES_OVERVIEW.map((service) => (
              <a
                key={service.id}
                href={`#${service.slug}`}
                className="inline-flex min-h-[44px] items-center rounded-full border border-border bg-surface-soft px-4 py-2 font-heading text-xs font-semibold text-heading transition-colors hover:border-brand hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand sm:text-sm"
              >
                {service.title}
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* Anchor Sections */}
      <section aria-labelledby="all-services-heading" className="section-padding bg-background">
        <div className="container-main">
          <h2 id="all-services-heading" className="sr-only">
            Detailed Service Overview
          </h2>
          <div className="space-y-8 sm:space-y-12">
            {SERVICES_OVERVIEW.map((service, idx) => {
              const hasSubpage = service.href.startsWith("/services/");
              return (
                <article
                  key={service.id}
                  id={service.slug}
                  className="brand-card scroll-mt-24 overflow-hidden p-5 sm:p-8 lg:p-10"
                >
                  <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
                    <div
                      className={
                        idx % 2 === 1
                          ? "lg:order-2 lg:col-span-5"
                          : "lg:col-span-5"
                      }
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-border bg-surface-soft">
                        {/* Required image: {service.imageNote} */}
                        <Image
                          src={service.image}
                          alt={service.imageAlt}
                          width={960}
                          height={640}
                          loading="lazy"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 450px"
                          className="h-full w-full rounded-xl object-cover"
                        />
                      </div>
                    </div>

                    <div
                      className={
                        idx % 2 === 1
                          ? "lg:order-1 lg:col-span-7"
                          : "lg:col-span-7"
                      }
                    >
                      <Badge variant="default" className="mb-3">
                        0{idx + 1} &middot; Core Capability
                      </Badge>
                      <h3 className="font-heading text-xl font-bold text-heading sm:text-2xl lg:text-3xl">
                        {service.title}
                      </h3>
                      <p className="mt-3 max-w-prose text-base leading-relaxed text-body">
                        {service.shortDescription}
                      </p>

                      <ul className="mt-5 space-y-2.5 border-t border-border pt-5">
                        {service.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm font-medium text-heading"
                          >
                            <CheckCircle2
                              className="mt-0.5 size-4 shrink-0 text-brand"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                        {hasSubpage ? (
                          <Link
                            href={service.href}
                            className="btn-primary-pill min-h-[48px] w-full sm:w-auto"
                          >
                            <span>Explore {service.title}</span>
                            <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
                          </Link>
                        ) : (
                          <Link
                            href={`/contact?service=${encodeURIComponent(service.title)}`}
                            className="btn-primary-pill min-h-[48px] w-full sm:w-auto"
                          >
                            <span>Discuss {service.title}</span>
                            <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
                          </Link>
                        )}
                        {hasSubpage && (
                          <Link
                            href={`/contact?service=${encodeURIComponent(service.title)}`}
                            className="inline-flex min-h-[44px] items-center justify-center font-heading text-sm font-semibold text-heading transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-sm"
                          >
                            Request a Proposal
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="services-process-heading"
        className="section-padding border-t border-border bg-surface-soft"
      >
        <div className="container-main">
          <SectionHeading
            id="services-process-heading"
            eyebrow="Delivery Lifecycle"
            title="How Every Engagement Moves From Discovery to Scale"
            accentWord="Scale"
          />
          <ProcessSteps />
        </div>
      </section>

      <CTABanner />
    </>
  );
}
