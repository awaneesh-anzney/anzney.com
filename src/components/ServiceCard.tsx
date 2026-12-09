import Link from "next/link";
import Image from "next/image";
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
    <Card className="group h-full justify-between overflow-hidden">
      <div>
        {/* Technology visual header */}
        <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-surface-soft">
          {/* Required image: {service.imageNote} */}
          <Image
            src={service.image}
            alt={service.imageAlt}
            width={960}
            height={640}
            loading="lazy"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <div className="absolute bottom-3 left-3 inline-flex size-10 items-center justify-center rounded-xl border border-border bg-background/95 text-brand-dark shadow-sm backdrop-blur-xs">
            <Icon className="size-5" aria-hidden="true" />
          </div>
        </div>

        <CardHeader className="px-5 pt-5 pb-2 sm:px-6 sm:pt-6">
          <CardTitle className="text-lg sm:text-xl">{service.title}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 px-5 pb-4 sm:px-6 sm:pb-5">
          <p className="text-base leading-relaxed text-body">
            {service.shortDescription}
          </p>
          <ul className="space-y-2 border-t border-border pt-4">
            {service.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-sm font-medium text-heading"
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
      <CardFooter className="px-5 pb-5 pt-1 sm:px-6 sm:pb-6">
        <Link
          href={service.href}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-sm font-heading text-sm font-semibold text-brand-dark transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
        >
          <span>Explore {service.title}</span>
          <ArrowRight
            className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </CardFooter>
    </Card>
  );
}
