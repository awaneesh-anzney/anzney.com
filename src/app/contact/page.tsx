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
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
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
                  <div className="brand-card h-[480px] animate-pulse bg-surface-soft p-6 sm:p-8" />
                }
              >
                <ContactForm />
              </React.Suspense>
            </div>

            {/* Right: Regional Offices & WhatsApp CTA */}
            <div className="space-y-6 lg:col-span-5">
              <div className="brand-card bg-surface-soft p-5 sm:p-7">
                <Badge variant="default" className="mb-3">
                  Direct Channels
                </Badge>
                <h2 className="font-heading text-xl font-bold text-heading sm:text-2xl">
                  Prefer Instant Messaging?
                </h2>
                <p className="mt-2 text-base leading-relaxed text-body">
                  Reach our regional delivery desk directly via WhatsApp or
                  email for urgent scoping and dedicated developer availability.
                </p>

                <div className="mt-5 space-y-3 border-t border-border pt-5 text-sm">
                  <p className="flex items-center gap-2.5 break-all text-heading">
                    <Mail className="size-4 shrink-0 text-brand" aria-hidden="true" />
                    <span className="font-semibold">{SITE_INFO.email}</span>
                  </p>
                  <p className="flex items-center gap-2.5 break-words text-heading">
                    <Phone className="size-4 shrink-0 text-brand" aria-hidden="true" />
                    <span className="font-semibold">{SITE_INFO.phone}</span>
                  </p>
                </div>

                <div className="mt-6">
                  <a
                    href={SITE_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary-pill min-h-[48px] w-full"
                  >
                    <MessageCircle className="size-4 shrink-0" aria-hidden="true" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Country Offices */}
              <div className="space-y-4">
                <h2 className="font-heading text-xl font-bold text-heading sm:text-2xl">
                  Regional Offices
                </h2>
                {OFFICES.map((office) => (
                  <article key={office.country} className="brand-card p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-heading text-lg font-bold text-heading">
                        {office.country} &mdash; {office.city}
                      </h3>
                      <Badge variant="secondary">{office.badge}</Badge>
                    </div>
                    <p className="mt-2 flex items-start gap-2 break-words text-sm text-body">
                      <MapPin
                        className="mt-0.5 size-4 shrink-0 text-brand"
                        aria-hidden="true"
                      />
                      <span>{office.address}</span>
                    </p>
                    <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs font-medium text-muted-text">
                      <span>{office.phone}</span>
                      <span aria-hidden="true">&middot;</span>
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
          <div className="mb-6 sm:mb-8">
            <h2
              id="map-section-heading"
              className="font-heading text-2xl font-bold text-heading sm:text-3xl lg:text-4xl"
            >
              Serving India, UAE &amp; Saudi Arabia
            </h2>
            <p className="mt-2 max-w-prose text-base leading-relaxed text-body">
              Replace this map preview block with your embedded Google Maps
              iframe or interactive regional office locator.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border bg-background p-2.5 shadow-sm sm:p-3">
            <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-border bg-surface-soft sm:aspect-[2/1]">
              {/* Required image: Illustrated or map-style graphic highlighting India, UAE, and Saudi Arabia office hubs (1200x600) */}
              <Image
                src="/images/contact/map-preview.webp"
                alt="Map placeholder showing Anzney Technovation client hubs in India, UAE, and Saudi Arabia"
                width={1200}
                height={600}
                loading="lazy"
                sizes="(max-width: 640px) 100vw, (max-width: 1280px) 95vw, 1216px"
                className="h-full w-full rounded-xl object-cover"
              />
              <div className="hidden sm:flex sm:absolute sm:inset-0 sm:items-center sm:justify-center sm:p-6">
                <div className="max-w-lg rounded-2xl border border-border bg-background/95 p-6 text-center shadow-lg backdrop-blur-xs">
                  <p className="font-heading text-xs font-bold uppercase tracking-wider text-brand">
                    Map Embed Placeholder
                  </p>
                  <p className="mt-2 font-heading text-lg font-bold text-heading">
                    Bengaluru &bull; Dubai &bull; Riyadh
                  </p>
                  <p className="mt-1 break-words text-sm text-body">
                    Insert your verified Google Maps embed URL or office
                    coordinates ([ADDRESS_INDIA], [ADDRESS_UAE], [ADDRESS_KSA]).
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-3 rounded-xl bg-surface-soft p-4 text-center sm:hidden">
              <p className="font-heading text-xs font-bold uppercase tracking-wider text-brand">
                Map Embed Placeholder
              </p>
              <p className="mt-1 font-heading text-base font-bold text-heading">
                Bengaluru &bull; Dubai &bull; Riyadh
              </p>
              <p className="mt-1 break-words text-sm text-body">
                Insert your verified Google Maps embed URL or office coordinates.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
