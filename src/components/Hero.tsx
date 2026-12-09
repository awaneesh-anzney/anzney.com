"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  Globe,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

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
  {
    label: "AI-Powered Technology",
    sublabel: "RAG & LLM Copilots",
    icon: Cpu,
  },
  {
    label: "Innovative Solutions",
    sublabel: "Next.js & Cloud SaaS",
    icon: Sparkles,
  },
  {
    label: "Future-Ready Services",
    sublabel: "DevOps & Growth Pods",
    icon: Layers,
  },
];

const HERO_PROOF_METRICS = [
  { value: "5–7 Days", label: "Developer Onboarding" },
  { value: "99.9%", label: "Cloud Uptime SLA" },
  { value: "3 Regions", label: "India • UAE • KSA" },
];

const EASE = [0.22, 1, 0.36, 1] as const;

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: EASE },
  },
};

export function Hero({
  headline = "Anzney Technovation",
  subtitle = "Innovating the Future with AI",
  description = "We architect high-speed web platforms, embed senior dedicated developers, automate resilient DevOps pipelines, and accelerate digital growth for ambitious enterprises across India, Saudi Arabia, the UAE, and worldwide.",
  primaryCtaLabel = "Explore Our Solutions",
  primaryCtaHref = "/services",
  secondaryCtaLabel = "Book a Discovery Call",
  secondaryCtaHref = "/contact",
}: HeroProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-[85svh] w-full items-center overflow-hidden border-b border-border bg-surface-soft bg-tech-grid py-8 sm:py-10 lg:py-12"
    >
      {/* Subtle warm editorial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-brand-light/45 blur-3xl"
      />

      <div className="container-main relative z-10">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Staggered Brand Copy, CTAs, Proof Metrics & Highlights */}
          <motion.div
            variants={prefersReducedMotion ? undefined : containerVariants}
            initial={prefersReducedMotion ? false : "hidden"}
            animate={prefersReducedMotion ? undefined : "visible"}
            className="flex flex-col items-start gap-4 text-left sm:gap-5 lg:col-span-6"
          >
            <motion.div
              variants={prefersReducedMotion ? undefined : itemVariants}
              className="inline-flex items-center gap-2 rounded-full border border-brand/25 bg-background px-3.5 py-1.5 text-xs font-semibold text-heading shadow-2xs"
            >
              <motion.span
                aria-hidden="true"
                className="size-2 rounded-full bg-brand"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { scale: [1, 1.35, 1], opacity: [1, 0.55, 1] }
                }
                transition={{
                  duration: 2.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <Globe className="size-3.5 text-brand" aria-hidden="true" />
              <span>Trusted Delivery: India &bull; UAE &bull; Saudi Arabia</span>
            </motion.div>

            <motion.div variants={prefersReducedMotion ? undefined : itemVariants}>
              <h1
                id="hero-heading"
                className="font-heading text-3xl font-bold leading-tight text-heading sm:text-4xl lg:text-5xl xl:text-[3.4rem]"
              >
                {headline}
              </h1>
              <p className="mt-2 font-heading text-lg font-bold text-brand sm:text-2xl">
                {subtitle}
              </p>
            </motion.div>

            <motion.p
              variants={prefersReducedMotion ? undefined : itemVariants}
              className="max-w-xl text-base leading-relaxed text-body"
            >
              {description}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={prefersReducedMotion ? undefined : itemVariants}
              className="flex w-full flex-col gap-3 pt-1 sm:w-auto sm:flex-row sm:items-center sm:gap-4"
            >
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
            </motion.div>

            {/* Compact Proof Metrics */}
            <motion.div
              variants={prefersReducedMotion ? undefined : itemVariants}
              className="grid w-full grid-cols-3 gap-3 border-y border-border/80 py-3.5 sm:max-w-lg"
            >
              {HERO_PROOF_METRICS.map((metric) => (
                <div key={metric.label} className="min-w-0">
                  <p className="font-heading text-base font-extrabold text-heading sm:text-lg">
                    {metric.value}
                  </p>
                  <p className="text-[11px] font-medium text-muted-text sm:text-xs">
                    {metric.label}
                  </p>
                </div>
              ))}
            </motion.div>

            {/* 3 Highlight Badges */}
            <motion.div
              variants={prefersReducedMotion ? undefined : itemVariants}
              className="grid w-full grid-cols-1 gap-3 sm:grid-cols-3"
            >
              {HIGHLIGHT_BADGES.map((item) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.label}
                    whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                    transition={{ duration: 0.2, ease: EASE }}
                    className="flex min-h-[52px] items-center gap-2.5 rounded-xl border border-border bg-background/95 px-3 py-2.5 shadow-2xs transition-colors hover:border-brand/40"
                  >
                    <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand-light text-brand-dark">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-heading text-xs font-bold text-heading">
                        {item.label}
                      </p>
                      <p className="truncate text-[11px] text-muted-text">
                        {item.sublabel}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>

          {/* Right Column: Layered Modern Tech Showcase */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.98 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.12, ease: EASE }}
            className="lg:col-span-6"
          >
            <div className="rounded-3xl border border-border bg-background p-3 shadow-xl sm:p-4">
              {/* Sleek window header strip */}
              <div className="mb-3 flex items-center justify-between gap-3 rounded-2xl bg-surface-soft px-3.5 py-2.5">
                <div className="flex items-center gap-2">
                  <Image
                    src="/anzney-logo-square-512.png"
                    alt="Anzney Technovation emblem"
                    width={512}
                    height={512}
                    sizes="28px"
                    className="size-7 rounded-lg object-cover"
                  />
                  <span className="font-heading text-xs font-bold text-heading sm:text-sm">
                    Anzney Engineering Cloud
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border border-brand/20 bg-brand-light px-2.5 py-1 text-[11px] font-semibold text-brand-dark">
                  <ShieldCheck className="size-3.5 shrink-0" aria-hidden="true" />
                  <span>Enterprise Ready</span>
                </span>
              </div>

              <motion.div
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { y: [0, -4, 0] }
                }
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border bg-surface-soft"
              >
                <Image
                  src="/images/hero-visual.png"
                  alt="Anzney Technovation cloud infrastructure, full-stack code, AI neural network, and digital analytics platform"
                  width={1200}
                  height={900}
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="h-full w-full rounded-2xl object-cover"
                />
              </motion.div>

              {/* Bottom capability & regional alignment bar */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-dark-surface px-4 py-3 text-white">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-white/90 sm:text-sm">
                  <span>IST (India)</span>
                  <span aria-hidden="true" className="text-white/40">&bull;</span>
                  <span>GST (UAE)</span>
                  <span aria-hidden="true" className="text-white/40">&bull;</span>
                  <span>AST (KSA)</span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand px-3 py-1 text-xs font-semibold text-white">
                  <CheckCircle2 className="size-3.5 shrink-0" aria-hidden="true" />
                  <span>100% IP Ownership</span>
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
