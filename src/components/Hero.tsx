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

  const motionProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
      };

  const rightMotionProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-border bg-surface-soft pt-28 pb-14 lg:pt-36 lg:pb-24"
    >
      <div className="container-main">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column */}
          <motion.div {...motionProps} className="lg:col-span-7">
            <Badge variant="default" className="mb-5">
              Serving India • UAE • Saudi Arabia &amp; Global Teams
            </Badge>

            <h1
              id="hero-heading"
              className="font-heading text-4xl font-extrabold leading-[1.12] text-heading sm:text-5xl lg:text-[3.35rem]"
            >
              {headline}
            </h1>

            <p className="mt-3 font-heading text-xl font-bold text-brand sm:text-2xl">
              {subtitle}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-body sm:text-lg">
              {description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={primaryCtaHref}
                className="btn-primary-pill px-7 py-3.5 text-sm sm:text-base"
              >
                <span>{primaryCtaLabel}</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href={secondaryCtaHref}
                className="inline-flex items-center justify-center rounded-full border border-border bg-background px-6 py-3.5 font-heading text-sm font-semibold text-heading transition-colors hover:border-brand/50 hover:bg-background hover:text-brand focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand/30 sm:text-base"
              >
                {secondaryCtaLabel}
              </Link>
            </div>

            {/* 3 Highlight Badges */}
            <div className="mt-10 flex flex-wrap gap-3">
              {HIGHLIGHT_BADGES.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-xs font-semibold text-heading shadow-2xs sm:text-sm"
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

          {/* Right column: Editorial visual frame */}
          <motion.div {...rightMotionProps} className="lg:col-span-5">
            <div className="relative rounded-2xl border border-border bg-background p-3 shadow-xl">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border bg-surface-soft">
                {/* Required image: High-resolution editorial photo of senior software architects collaborating in a modern bright studio (1200x900) */}
                <Image
                  src="/images/hero.webp"
                  alt="Anzney Technovation engineering team building AI-powered web and cloud platforms"
                  width={1200}
                  height={900}
                  priority
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="h-full w-full object-cover"
                />
                {/* Crisp architectural summary overlay inside frame */}
                <div className="absolute inset-x-4 bottom-4 rounded-xl border border-border bg-background/95 p-4 shadow-md backdrop-blur-xs">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-heading text-xs font-semibold uppercase tracking-wider text-brand">
                        Delivery Architecture
                      </p>
                      <p className="mt-0.5 font-heading text-sm font-bold text-heading">
                        Full-Stack • DevOps • AI Copilots
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-brand-light px-2.5 py-1 text-xs font-semibold text-brand-dark">
                      <CheckCircle2 className="size-3.5" aria-hidden="true" />
                      99.9% SLA
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2 rounded-xl bg-surface-soft p-3 text-center">
                <div>
                  <p className="font-heading text-base font-bold text-heading">
                    India
                  </p>
                  <p className="text-xs text-muted-text">IST Hub</p>
                </div>
                <div className="border-x border-border">
                  <p className="font-heading text-base font-bold text-heading">
                    UAE
                  </p>
                  <p className="text-xs text-muted-text">GST Hub</p>
                </div>
                <div>
                  <p className="font-heading text-base font-bold text-heading">
                    KSA
                  </p>
                  <p className="text-xs text-muted-text">AST Hub</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
