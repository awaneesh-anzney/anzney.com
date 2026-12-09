import Link from "next/link";
import {
  ArrowRight,
  Check,
  CloudCog,
  Code2,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import type { ServiceOverviewItem } from "@/data/site-data";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

const ICON_MAP = {
  Code2,
  Users,
  CloudCog,
  TrendingUp,
  Sparkles,
  ShieldCheck,
};

interface ServiceCardProps {
  service: ServiceOverviewItem;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const Icon = ICON_MAP[service.iconName];

  return (
    <Card className="h-full justify-between">
      <div>
        <CardHeader>
          <div className="mb-3 inline-flex size-12 items-center justify-center rounded-xl bg-brand-light text-brand-dark">
            <Icon className="size-6" aria-hidden="true" />
          </div>
          <CardTitle>{service.title}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm leading-relaxed text-body">
            {service.shortDescription}
          </p>
          <ul className="space-y-2 border-t border-border pt-4">
            {service.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-xs font-medium text-heading sm:text-sm"
              >
                <Check
                  className="mt-0.5 size-4 shrink-0 text-brand"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </div>
      <CardFooter>
        <Link
          href={service.href}
          className="group inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-brand-dark transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-sm"
        >
          <span>Explore {service.title}</span>
          <ArrowRight
            className="size-4 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </CardFooter>
    </Card>
  );
}
