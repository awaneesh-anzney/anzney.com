import * as React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { OFFICES, SITE_INFO } from "@/data/site-data";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us | Anzney Technovation",
  description:
    "Connect with Anzney Technovation across India, the UAE, and Saudi Arabia for web development, dedicated developers, DevOps, and digital marketing.",
  path: "/contact",
  keywords: [
    "Contact Anzney Technovation",
    "Hire Developers India UAE Saudi Arabia",
    "IT Consulting Quote",
  ],
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />

      <PageHero
        badge="Get in Touch"
        title="Start a Conversation With Our Engineering Team"
        accentWord="Engineering Team"
        subtitle="Share your goals, timeline, and target market. A senior solution architect will follow up within one business day across IST, GST, or AST hours."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact" },
        ]}
      />

      <section aria-labelledby="contact-form-heading" className="section-padding bg-background">
        <div className="container-main">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Contact Form */}
            <div className="lg:col-span-7">
              <h2
                id="contact-form-heading"
                className="mb-6 font-heading text-2xl font-bold text-heading sm:text-3xl"
              >
                Tell Us About Your Project
              </h2>
              <React.Suspense
                fallback={
                  <div className="brand-card h-[480px] animate-pulse bg-surface-soft p-8" />
                }
              >
                <ContactForm />
              </React.Suspense>
            </div>

            {/* Right: Regional Offices & WhatsApp CTA */}
            <div className="space-y-6 lg:col-span-5">
              <div className="brand-card bg-surface-soft p-6 sm:p-7">
                <Badge variant="default" className="mb-3">
                  Direct Channels
                </Badge>
                <h2 className="font-heading text-xl font-bold text-heading">
                  Prefer Instant Messaging?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-body">
                  Reach our regional delivery desk directly via WhatsApp or
                  email for urgent scoping and dedicated developer availability.
                </p>

                <div className="mt-5 space-y-3 border-t border-border pt-5 text-sm">
                  <p className="flex items-center gap-2.5 text-heading">
                    <Mail className="size-4 text-brand" aria-hidden="true" />
                    <span className="font-semibold">{SITE_INFO.email}</span>
                  </p>
                  <p className="flex items-center gap-2.5 text-heading">
                    <Phone className="size-4 text-brand" aria-hidden="true" />
                    <span className="font-semibold">{SITE_INFO.phone}</span>
                  </p>
                </div>

                <div className="mt-6">
                  <a
                    href={SITE_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary-pill w-full px-6 py-3 text-sm"
                  >
                    <MessageCircle className="size-4" aria-hidden="true" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Country Offices */}
              <div className="space-y-4">
                <h2 className="font-heading text-xl font-bold text-heading">
                  Regional Offices
                </h2>
                {OFFICES.map((office) => (
                  <article key={office.country} className="brand-card p-5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-heading text-base font-bold text-heading">
                        {office.country} — {office.city}
                      </h3>
                      <Badge variant="secondary">{office.badge}</Badge>
                    </div>
                    <p className="mt-2 flex items-start gap-2 text-sm text-body">
                      <MapPin
                        className="mt-0.5 size-4 shrink-0 text-brand"
                        aria-hidden="true"
                      />
                      <span>{office.address}</span>
                    </p>
                    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs font-medium text-muted-text">
                      <span>{office.phone}</span>
                      <span>&middot;</span>
                      <span>{office.hours}</span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Embedded Map Placeholder */}
      <section
        aria-labelledby="map-section-heading"
        className="section-padding border-t border-border bg-surface-soft"
      >
        <div className="container-main">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2
                id="map-section-heading"
                className="font-heading text-2xl font-bold text-heading sm:text-3xl"
              >
                Serving India, UAE &amp; Saudi Arabia
              </h2>
              <p className="mt-1 text-sm text-body sm:text-base">
                Replace this map preview block with your embedded Google Maps
                iframe or interactive regional office locator.
              </p>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-border bg-background p-3 shadow-sm">
            <div className="relative aspect-[2/1] overflow-hidden rounded-xl border border-border bg-surface-soft">
              {/* Required image: Illustrated or map-style graphic highlighting India, UAE, and Saudi Arabia office hubs (1200x600) */}
              <Image
                src="/images/contact/map-preview.webp"
                alt="Map placeholder showing Anzney Technovation client hubs in India, UAE, and Saudi Arabia"
                width={1200}
                height={600}
                loading="lazy"
                sizes="(max-width: 1200px) 100vw, 1200px"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center p-6">
                <div className="max-w-lg rounded-2xl border border-border bg-background/95 p-6 text-center shadow-lg backdrop-blur-xs">
                  <p className="font-heading text-xs font-bold uppercase tracking-wider text-brand">
                    Map Embed Placeholder
                  </p>
                  <p className="mt-2 font-heading text-lg font-bold text-heading">
                    Bengaluru &bull; Dubai &bull; Riyadh
                  </p>
                  <p className="mt-1 text-sm text-body">
                    Insert your verified Google Maps embed URL or office
                    coordinates (`[ADDRESS_INDIA]`, `[ADDRESS_UAE]`,
                    `[ADDRESS_KSA]`).
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
