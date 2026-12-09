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
        <div className="relative overflow-hidden rounded-2xl bg-dark-surface p-6 text-white shadow-xl sm:rounded-3xl sm:p-10 lg:p-14">
          <div className="relative z-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center lg:gap-10">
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
              <p className="mt-3 max-w-prose text-base leading-relaxed text-white/80">
                {description}
              </p>
            </div>

            <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
              <Link
                href={primaryHref}
                className="btn-primary-pill min-h-[48px] w-full sm:w-auto"
              >
                <span>{primaryLabel}</span>
                <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
              </Link>
              {secondaryLabel && (
                <Link
                  href={secondaryHref}
                  className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full border border-white/20 px-6 py-3 font-heading text-sm font-semibold text-white transition-colors hover:border-brand hover:text-brand-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand sm:w-auto sm:px-8 sm:py-3.5 sm:text-base"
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
