import type { Metadata } from "next";
import { SITE_INFO } from "@/data/site-data";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy | Anzney Technovation",
  description:
    "Read how Anzney Technovation collects, processes, and protects personal and business contact information.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy-policy" },
        ])}
      />

      <PageHero
        badge="Legal"
        title="Privacy Policy"
        subtitle="Last updated: December 9, 2026. This policy explains how Anzney Technovation handles inquiry data, analytics, and security safeguards."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
        ]}
      />

      <section className="section-padding bg-background">
        <div className="container-main">
          <div className="max-w-prose space-y-8 text-base leading-relaxed text-body">
            <div className="space-y-3">
              <h2 className="font-heading text-2xl font-bold text-heading sm:text-3xl">
                1. Information We Collect
              </h2>
              <p>
                When you submit a consultation request or contact form on{" "}
                {SITE_INFO.name}, we collect the details you voluntarily provide—such
                as your name, work email, phone number, company name, selected
                service, and project summary.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-heading text-2xl font-bold text-heading sm:text-3xl">
                2. How We Use Your Information
              </h2>
              <p>
                We use submitted information strictly to evaluate project scope,
                schedule technical discovery calls, prepare service proposals, and
                communicate regarding ongoing engagements. We never sell or rent
                client data to third parties.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-heading text-2xl font-bold text-heading sm:text-3xl">
                3. Data Security &amp; Regional Compliance
              </h2>
              <p>
                Because we serve organizations across India, the UAE, Saudi Arabia,
                and global regions, we apply least-privilege access controls,
                encrypted transport (TLS), and NDA-backed confidentiality across
                all client communications and codebases.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-heading text-2xl font-bold text-heading sm:text-3xl">
                4. Contact for Privacy Requests
              </h2>
              <p className="break-words">
                To request access, correction, or deletion of your inquiry data,
                please contact our team at{" "}
                <span className="break-all font-semibold text-heading">
                  {SITE_INFO.email}
                </span>{" "}
                or call{" "}
                <span className="font-semibold text-heading">
                  {SITE_INFO.phone}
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
