import type { Metadata } from "next";
import { SITE_INFO } from "@/data/site-data";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms of Service | Anzney Technovation",
  description:
    "Review the website terms of use, intellectual property notices, and engagement terms for Anzney Technovation.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Terms of Service", path: "/terms" },
        ])}
      />

      <PageHero
        badge="Legal"
        title="Terms of Service"
        subtitle="Last updated: December 9, 2026. Guidelines governing use of the Anzney Technovation website and consultation inquiries."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Terms" },
        ]}
      />

      <section className="section-padding bg-background">
        <div className="container-main">
          <div className="max-w-prose space-y-8 text-base leading-relaxed text-body">
            <div className="space-y-3">
              <h2 className="font-heading text-2xl font-bold text-heading sm:text-3xl">
                1. Acceptance of Terms
              </h2>
              <p className="break-words">
                By accessing {SITE_INFO.url}, you agree to these Terms of Service
                and all applicable laws in your jurisdiction. Commercial software
                development, dedicated developer engagements, DevOps retainers, and
                marketing campaigns are governed by separate signed Master Services
                Agreements (MSA) and Statements of Work (SOW).
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-heading text-2xl font-bold text-heading sm:text-3xl">
                2. Intellectual Property
              </h2>
              <p>
                All trademarks, brand assets, copy, and software accelerators
                displayed on this site belong to {SITE_INFO.name} unless otherwise
                noted. Client project IP ownership is transferred upon milestone
                settlement as specified in each executed SOW.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-heading text-2xl font-bold text-heading sm:text-3xl">
                3. Service Availability &amp; Disclaimers
              </h2>
              <p>
                Information on this website is provided for general overview
                purposes and does not constitute a binding technical guarantee
                outside an executed agreement.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-heading text-2xl font-bold text-heading sm:text-3xl">
                4. Contact
              </h2>
              <p className="break-words">
                Questions regarding these terms may be directed to{" "}
                <span className="break-all font-semibold text-heading">
                  {SITE_INFO.email}
                </span>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
