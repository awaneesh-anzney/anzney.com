import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs, type BreadcrumbItem } from "@/components/Breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  title: string;
  accentWord?: string;
  subtitle: string;
  badge?: string;
  breadcrumbs?: BreadcrumbItem[];
  ctaLabel?: string;
  ctaHref?: string;
  className?: string;
}

export function PageHero({
  title,
  accentWord,
  subtitle,
  badge,
  breadcrumbs,
  ctaLabel,
  ctaHref = "/contact",
  className,
}: PageHeroProps) {
  const renderTitle = () => {
    if (!accentWord || !title.includes(accentWord)) {
      return title;
    }
    const parts = title.split(accentWord);
    return (
      <>
        {parts[0]}
        <span className="text-brand">{accentWord}</span>
        {parts.slice(1).join(accentWord)}
      </>
    );
  };

  return (
    <section
      aria-labelledby="page-hero-title"
      className={cn(
        "border-b border-border bg-surface-soft pt-28 pb-14 lg:pt-36 lg:pb-20",
        className
      )}
    >
      <div className="container-main">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
        <div className="max-w-3xl">
          {badge && (
            <Badge variant="default" className="mb-4">
              {badge}
            </Badge>
          )}
          <h1
            id="page-hero-title"
            className="font-heading text-3xl font-extrabold leading-[1.15] text-heading sm:text-5xl"
          >
            {renderTitle()}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-body sm:text-lg">
            {subtitle}
          </p>
          {ctaLabel && (
            <div className="mt-8">
              <Link href={ctaHref} className="btn-primary-pill px-7 py-3.5 text-sm sm:text-base">
                <span>{ctaLabel}</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
