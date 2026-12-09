"use client";

import * as React from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, MapPin, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/site-data";
import { cn } from "@/lib/utils";

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  company: string;
  location: string;
}

interface TestimonialCarouselProps {
  items?: TestimonialItem[];
}

export function TestimonialCarousel({
  items = TESTIMONIALS,
}: TestimonialCarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: true,
    slidesToScroll: 1,
  });
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const [scrollSnaps, setScrollSnaps] = React.useState<number[]>(() =>
    items.map((_, index) => index)
  );

  React.useEffect(() => {
    if (!emblaApi) return;

    const syncCarousel = () => {
      setScrollSnaps(emblaApi.scrollSnapList());
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };

    const rafId = requestAnimationFrame(syncCarousel);
    emblaApi.on("select", syncCarousel);
    emblaApi.on("reInit", syncCarousel);

    return () => {
      cancelAnimationFrame(rafId);
      emblaApi.off("select", syncCarousel);
      emblaApi.off("reInit", syncCarousel);
    };
  }, [emblaApi]);

  return (
    <div className="relative">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="-ml-4 flex sm:-ml-5">
          {items.map((item, idx) => (
            <div
              key={`${item.company}-${idx}`}
              className="min-w-0 flex-[0_0_100%] pl-4 sm:pl-5 lg:flex-[0_0_50%]"
            >
              <article className="brand-card flex h-full flex-col justify-between p-5 sm:p-7">
                <div>
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex size-10 items-center justify-center rounded-xl bg-brand-light text-brand-dark">
                      <Quote className="size-5" aria-hidden="true" />
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-border bg-surface-soft px-3 py-1 text-xs font-semibold text-muted-text">
                      <MapPin className="size-3.5 text-brand" aria-hidden="true" />
                      {item.location}
                    </span>
                  </div>
                  <blockquote className="text-base leading-relaxed text-heading">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-6 border-t border-border pt-4">
                  <p className="font-heading text-base font-bold text-heading">
                    {item.author}
                  </p>
                  <p className="text-sm text-muted-text">
                    {item.role} &middot; {item.company}
                  </p>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>

      {/* Carousel controls */}
      <div className="mt-6 flex items-center justify-between gap-4 sm:mt-8">
        <div
          className="flex flex-wrap items-center gap-1"
          role="tablist"
          aria-label="Testimonial slides"
        >
          {scrollSnaps.map((_, idx) => (
            <button
              key={idx}
              type="button"
              role="tab"
              onClick={() => emblaApi?.scrollTo(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              aria-selected={selectedIndex === idx}
              className="inline-flex min-h-[44px] min-w-[28px] cursor-pointer items-center justify-center px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-full"
            >
              <span
                className={cn(
                  "block h-2.5 rounded-full transition-all",
                  selectedIndex === idx
                    ? "w-7 bg-brand"
                    : "w-2.5 bg-border hover:bg-muted-text"
                )}
              />
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => emblaApi?.scrollPrev()}
            aria-label="Previous testimonial"
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-border bg-background text-heading transition-colors hover:border-brand hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => emblaApi?.scrollNext()}
            aria-label="Next testimonial"
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-border bg-background text-heading transition-colors hover:border-brand hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
