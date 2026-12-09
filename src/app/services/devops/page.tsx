import type { Metadata } from "next";
import { SERVICE_DETAILS } from "@/data/site-data";
import {
  buildBreadcrumbSchema,
  buildFAQSchema,
  buildPageMetadata,
  buildServiceSchema,
} from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { ServiceDetailView } from "@/components/ServiceDetailView";

const service = SERVICE_DETAILS["devops"];

export const metadata: Metadata = buildPageMetadata({
  title: service.metaTitle,
  description: service.metaDescription,
  path: service.path,
  keywords: service.keywords,
});

export default function DevOpsPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.title, path: service.path },
        ])}
      />
      <JsonLd
        data={buildServiceSchema({
          name: service.title,
          description: service.metaDescription,
          path: service.path,
          serviceType: "DevOps & Cloud Engineering",
        })}
      />
      <JsonLd data={buildFAQSchema(service.faqs)} />
      <ServiceDetailView service={service} />
    </>
  );
}
