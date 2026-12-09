import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  title: string;
  accentWord?: string;
  subtitle: string;
  badge?: string;
  ctaLabel?: string;
  ctaHref?: string;
  className?: string;
}

export function PageHero({
  title,
  accentWord,
  subtitle,
  badge,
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
        "border-b border-border bg-surface-soft py-8 sm:py-10 lg:py-12",
        className
      )}
    >
      <div className="container-main">
        <div className="flex max-w-3xl flex-col items-start gap-3">
          {badge && <Badge variant="default">{badge}</Badge>}
          <h1
            id="page-hero-title"
            className="font-heading text-3xl font-bold leading-tight text-heading sm:text-4xl lg:text-5xl"
          >
            {renderTitle()}
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-body">
            {subtitle}
          </p>
          {ctaLabel && (
            <div className="w-full pt-1 sm:w-auto">
              <Link
                href={ctaHref}
                className="btn-primary-pill min-h-[48px] w-full sm:w-auto"
              >
                <span>{ctaLabel}</span>
                <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
