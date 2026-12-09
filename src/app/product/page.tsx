import type { Metadata } from "next";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { ProductCatalog } from "@/components/ProductCatalog";
import { CTABanner } from "@/components/CTABanner";

export const metadata: Metadata = buildPageMetadata({
  title: "Products & Accelerators | Anzney Technovation",
  description:
    "Explore Anzney Technovation AI copilots, cloud DevOps dashboards, and bilingual GCC commerce accelerators built for rapid enterprise deployment.",
  path: "/product",
  keywords: [
    "Anzney Products",
    "AI Workflow Platform",
    "Cloud FinOps Dashboard",
    "Bilingual Arabic English Next.js Accelerator",
  ],
});

export default function ProductPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Product", path: "/product" },
        ])}
      />

      <PageHero
        badge="Product Suite"
        title="Software Accelerators & AI Platforms Built for Enterprise Speed"
        accentWord="Enterprise Speed"
        subtitle="Deploy production-tested modules—from private enterprise AI copilots to Kubernetes FinOps and bilingual GCC storefronts—customized to your stack."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Product" },
        ]}
        ctaLabel="Request a Live Walkthrough"
      />

      <section aria-labelledby="product-catalog-heading" className="section-padding bg-background">
        <div className="container-main">
          <SectionHeading
            id="product-catalog-heading"
            eyebrow="Solutions Showcase"
            title="Filter by Capability Area"
            accentWord="Capability"
            description="Every accelerator can be deployed standalone or integrated into a custom engineering engagement."
          />
          <ProductCatalog />
        </div>
      </section>

      <CTABanner
        title="Need a Custom Product Built on Our Accelerators?"
        description="Combine Anzney modules with a dedicated engineering squad to cut months off your go-to-market timeline."
        primaryLabel="Book a Product Demo"
        primaryHref="/contact?service=Product+Consultation"
      />
    </>
  );
}
