import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface CTABannerProps {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function CTABanner({
  title = "Ready to Build Reliable, AI-Enabled Software?",
  description = "Partner with Anzney Technovation for web engineering, dedicated developers, DevOps automation, and digital growth across India, the UAE, Saudi Arabia, and beyond.",
  primaryLabel = "Book a Consultation",
  primaryHref = "/contact",
  secondaryLabel = "Explore Services",
  secondaryHref = "/services",
}: CTABannerProps) {
  return (
    <section aria-labelledby="cta-banner-heading" className="section-padding">
      <div className="container-main">
        <div className="relative overflow-hidden rounded-3xl bg-dark-surface px-6 py-12 text-white shadow-xl sm:px-12 lg:px-16 lg:py-16">
          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="font-heading text-xs font-semibold uppercase tracking-widest text-brand">
                Let&apos;s Ship Together
              </p>
              <h2
                id="cta-banner-heading"
                className="mt-2 font-heading text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl"
              >
                {title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
                {description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <Link
                href={primaryHref}
                className="btn-primary-pill px-7 py-3.5 text-sm sm:text-base"
              >
                <span>{primaryLabel}</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              {secondaryLabel && (
                <Link
                  href={secondaryHref}
                  className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3.5 font-heading text-sm font-semibold text-white transition-colors hover:border-brand hover:text-brand-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand sm:text-base"
                >
                  {secondaryLabel}
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
