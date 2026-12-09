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

  const textMotionProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
      };

  const visualMotionProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-[85svh] w-full flex-col justify-center overflow-hidden border-b border-border bg-surface-soft py-12 sm:py-16 lg:min-h-[90vh] lg:py-20"
    >
      <div className="container-main flex flex-col items-center gap-8 sm:gap-10">
        {/* Centered Hero Content */}
        <motion.div
          {...textMotionProps}
          className="mx-auto flex w-full max-w-4xl flex-col items-center gap-4 text-center sm:gap-6"
        >
          <Badge variant="default" className="max-w-full text-center">
            Serving India &bull; UAE &bull; Saudi Arabia &amp; Global Teams
          </Badge>

          <h1
            id="hero-heading"
            className="font-heading text-3xl font-bold leading-tight text-heading sm:text-4xl lg:text-5xl xl:text-6xl"
          >
            {headline}
          </h1>

          <p className="font-heading text-lg font-bold text-brand sm:text-2xl">
            {subtitle}
          </p>

          <p className="mx-auto max-w-2xl text-base leading-relaxed text-body">
            {description}
          </p>

          {/* CTA Buttons */}
          <div className="flex w-full flex-col items-center justify-center gap-3 pt-1 sm:w-auto sm:flex-row sm:gap-4">
            <Link
              href={primaryCtaHref}
              className="btn-primary-pill min-h-[48px] w-full sm:w-auto"
            >
              <span>{primaryCtaLabel}</span>
              <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
            </Link>
            <Link
              href={secondaryCtaHref}
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full border border-border bg-background px-6 py-3 font-heading text-sm font-semibold text-heading transition-colors hover:border-brand/50 hover:text-brand focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand/30 sm:w-auto sm:px-8 sm:py-3.5 sm:text-base"
            >
              {secondaryCtaLabel}
            </Link>
          </div>

          {/* 3 Highlight Badges (1-col mobile, 3-col sm+) */}
          <div className="grid w-full max-w-3xl grid-cols-1 gap-4 pt-2 sm:grid-cols-3">
            {HIGHLIGHT_BADGES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex min-h-[48px] items-center justify-center gap-2.5 rounded-2xl border border-border bg-background px-4 py-3 text-xs font-semibold text-heading shadow-2xs sm:text-sm"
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

        {/* Centered Editorial Visual Frame */}
        <motion.div
          {...visualMotionProps}
          className="mx-auto w-full max-w-4xl"
        >
          <div className="rounded-2xl border border-border bg-background p-2.5 shadow-lg sm:p-4">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-border bg-surface-soft sm:aspect-video">
              {/* Required image: High-resolution editorial photo of senior software architects collaborating in a modern bright studio (1200x900) */}
              <Image
                src="/images/hero.webp"
                alt="Anzney Technovation engineering team building AI-powered web and cloud platforms"
                width={1200}
                height={900}
                priority
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 896px"
                className="h-full w-full rounded-xl object-cover"
              />
              <div className="absolute inset-x-3 bottom-3 rounded-xl border border-border bg-background/95 p-3 shadow-md backdrop-blur-xs sm:inset-x-5 sm:bottom-5 sm:p-4">
                <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
                  <div className="text-left">
                    <p className="font-heading text-[11px] font-semibold uppercase tracking-wider text-brand sm:text-xs">
                      Delivery Architecture
                    </p>
                    <p className="font-heading text-sm font-bold text-heading sm:text-base">
                      Full-Stack &bull; Cloud DevOps &bull; AI Copilots
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-light px-3 py-1 text-xs font-semibold text-brand-dark">
                    <CheckCircle2 className="size-3.5 shrink-0" aria-hidden="true" />
                    <span>99.9% Uptime SLA</span>
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2 rounded-xl bg-surface-soft p-3 text-center">
              <div>
                <p className="font-heading text-sm font-bold text-heading sm:text-base">
                  India
                </p>
                <p className="text-xs text-muted-text">IST Hub</p>
              </div>
              <div className="border-x border-border">
                <p className="font-heading text-sm font-bold text-heading sm:text-base">
                  UAE
                </p>
                <p className="text-xs text-muted-text">GST Hub</p>
              </div>
              <div>
                <p className="font-heading text-sm font-bold text-heading sm:text-base">
                  KSA
                </p>
                <p className="text-xs text-muted-text">AST Hub</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
