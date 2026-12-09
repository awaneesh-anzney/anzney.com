"use client";

import * as React from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { CLIENT_LOGOS } from "@/data/site-data";

export interface ClientLogoItem {
  name: string;
  region: string;
  src: string;
  alt: string;
}

interface ClientLogosProps {
  logos?: ClientLogoItem[];
  title?: string;
}

export function ClientLogos({
  logos = CLIENT_LOGOS,
  title = "Trusted by forward-thinking teams across India, UAE & Saudi Arabia",
}: ClientLogosProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: true,
    dragFree: true,
  });

  return (
    <section
      aria-labelledby="trusted-clients-heading"
      className="border-b border-border bg-background py-10 sm:py-12"
    >
      <div className="container-main">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h2
            id="trusted-clients-heading"
            className="font-heading text-xs font-bold uppercase tracking-wider text-muted-text sm:text-sm"
          >
            {title}
          </h2>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => emblaApi?.scrollPrev()}
              aria-label="Previous client logos"
              className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-border text-muted-text transition-colors hover:border-brand hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => emblaApi?.scrollNext()}
              aria-label="Next client logos"
              className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-border text-muted-text transition-colors hover:border-brand hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="-ml-4 flex">
            {logos.map((logo) => (
              <div
                key={logo.name}
                className="min-w-0 flex-[0_0_50%] pl-4 sm:flex-[0_0_33.333%] md:flex-[0_0_25%] lg:flex-[0_0_20%]"
              >
                <div className="flex h-20 flex-col items-center justify-center rounded-xl border border-border bg-surface-soft px-3 py-3 transition-colors hover:border-brand/40">
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    width={160}
                    height={40}
                    loading="lazy"
                    sizes="(max-width: 640px) 45vw, (max-width: 1024px) 25vw, 180px"
                    className="h-8 w-auto max-w-full object-contain"
                  />
                  <span className="mt-1 text-[11px] font-medium text-muted-text">
                    {logo.region}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
