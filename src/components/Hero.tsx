"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2, Cpu, Layers, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface HeroProps {
  headline?: string;
  subtitle?: string;
  description?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
}

const HIGHLIGHT_BADGES = [
  { label: "AI-Powered Technology", icon: Cpu },
  { label: "Innovative Solutions", icon: Sparkles },
  { label: "Future-Ready Services", icon: Layers },
];

export function Hero({
  headline = "Anzney Technovation",
  subtitle = "Innovating the Future with AI",
  description = "We build resilient web platforms, embed dedicated software engineering pods, automate cloud DevOps, and drive measurable digital growth for enterprises across India, Saudi Arabia, the UAE, and worldwide.",
  primaryCtaLabel = "Explore Our Solutions",
  primaryCtaHref = "/services",
  secondaryCtaLabel = "Start a Project",
  secondaryCtaHref = "/contact",
}: HeroProps) {
  const prefersReducedMotion = useReducedMotion();

  const leftMotionProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
      };

  const rightMotionProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    <section
      aria-labelledby="hero-heading"
      className="flex min-h-[85svh] w-full items-center overflow-hidden border-b border-border bg-surface-soft bg-tech-grid py-8 sm:py-10 lg:py-12"
    >
      <div className="container-main">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Brand Copy, CTAs & Highlights */}
          <motion.div
            {...leftMotionProps}
            className="flex flex-col items-start gap-4 text-left sm:gap-5 lg:col-span-6"
          >
            <Badge variant="default" className="max-w-full">
              Serving India &bull; UAE &bull; Saudi Arabia &amp; Global Teams
            </Badge>

            <div>
              <h1
                id="hero-heading"
                className="font-heading text-3xl font-bold leading-tight text-heading sm:text-4xl lg:text-5xl xl:text-[3.4rem]"
              >
                {headline}
              </h1>
              <p className="mt-2 font-heading text-lg font-bold text-brand sm:text-2xl">
                {subtitle}
              </p>
            </div>

            <p className="max-w-xl text-base leading-relaxed text-body">
              {description}
            </p>

            {/* CTA Buttons */}
            <div className="flex w-full flex-col gap-3 pt-1 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
              <Link
                href={primaryCtaHref}
                className="btn-primary-pill min-h-[48px] w-full sm:w-auto"
              >
                <span>{primaryCtaLabel}</span>
                <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
              </Link>
              <Link
                href={secondaryCtaHref}
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full border border-border bg-background px-6 py-3 font-heading text-sm font-semibold text-heading transition-colors hover:border-brand/50 hover:text-brand focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand/30 sm:w-auto sm:px-7 sm:py-3.5 sm:text-base"
              >
                {secondaryCtaLabel}
              </Link>
            </div>

            {/* 3 Highlight Badges */}
            <div className="grid w-full grid-cols-1 gap-3 pt-1 sm:grid-cols-3">
              {HIGHLIGHT_BADGES.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex min-h-[44px] items-center gap-2 rounded-xl border border-border bg-background px-3 py-2.5 text-xs font-semibold text-heading shadow-2xs"
                  >
                    <Icon
                      className="size-4 shrink-0 text-brand"
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column: Relevant Isometric Tech Illustration */}
          <motion.div {...rightMotionProps} className="lg:col-span-6">
            <div className="rounded-2xl border border-border bg-background p-2.5 shadow-lg sm:p-3.5">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-border bg-surface-soft">
                <Image
                  src="/images/hero-visual.jpg"
                  alt="Illustration of Anzney Technovation cloud architecture, full-stack code, AI neural network, and digital analytics"
                  width={1200}
                  height={900}
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="h-full w-full rounded-xl object-cover"
                />
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-surface-soft px-4 py-3">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold text-heading sm:text-sm">
                  <span>India (IST)</span>
                  <span aria-hidden="true" className="text-border">&bull;</span>
                  <span>UAE (GST)</span>
                  <span aria-hidden="true" className="text-border">&bull;</span>
                  <span>Saudi Arabia (AST)</span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-light px-3 py-1 text-xs font-semibold text-brand-dark">
                  <CheckCircle2 className="size-3.5 shrink-0" aria-hidden="true" />
                  <span>99.9% Uptime SLA</span>
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
