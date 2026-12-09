"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Cloud,
  Code2,
  Cpu,
  GitBranch,
  Globe,
  ShieldCheck,
  Terminal,
} from "lucide-react";

interface HeroProps {
  eyebrow?: string;
  description?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
}

const VERIFIED_HIGHLIGHTS = [
  {
    title: "Web, AI & Cloud",
    detail: "Full-stack platforms & automation",
  },
  {
    title: "Dedicated Engineers",
    detail: "Embedded squads for your roadmap",
  },
  {
    title: "India • UAE • Saudi Arabia",
    detail: "Serving clients worldwide",
  },
];

const PIPELINE_CHECKS = [
  "Next.js & TypeScript Architecture",
  "Private AI & Workflow Automation",
  "Cloud Infrastructure & CI/CD",
  "Security & Access Controls",
];

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero({
  eyebrow = "ENGINEERING DIGITAL EXCELLENCE",
  description = "We help ambitious businesses build scalable web platforms, intelligent AI solutions, and reliable cloud infrastructure with engineering that delivers real results.",
  primaryCtaLabel = "Explore Our Services",
  primaryCtaHref = "/services",
  secondaryCtaLabel = "Book a Discovery Call",
  secondaryCtaHref = "/contact",
}: HeroProps) {
  const prefersReducedMotion = useReducedMotion();

  const leftMotion = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.45, ease: EASE },
      };

  const rightMotion = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 14 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5, delay: 0.08, ease: EASE },
      };

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-[85svh] w-full items-center border-b border-border bg-surface-soft bg-tech-grid py-10 sm:py-12 lg:py-16"
    >
      <div className="container-main">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column — Editorial Content */}
          <motion.div
            {...leftMotion}
            className="flex flex-col items-start gap-5 text-left lg:col-span-6"
          >
            <p className="inline-flex items-center gap-2.5 font-heading text-xs font-bold uppercase tracking-[0.16em] text-brand-dark">
              <span
                aria-hidden="true"
                className="inline-block h-px w-6 bg-brand"
              />
              <span>{eyebrow}</span>
            </p>

            <h1
              id="hero-heading"
              className="text-balance font-heading text-3xl font-bold leading-[1.12] tracking-tight text-heading sm:text-4xl lg:text-5xl xl:text-[3.35rem]"
            >
              We Build{" "}
              <span className="text-brand">Digital Products</span> That Move
              Businesses Forward.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-body sm:text-lg">
              {description}
            </p>

            {/* Primary & Minimal Secondary CTAs */}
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
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full border border-border bg-background px-6 py-3 font-heading text-sm font-semibold text-heading transition-colors hover:border-heading/30 hover:bg-background/80 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand/30 sm:w-auto sm:px-7 sm:py-3.5 sm:text-base"
              >
                {secondaryCtaLabel}
              </Link>
            </div>

            {/* Three Genuine Business Highlights */}
            <div className="mt-2 grid w-full grid-cols-1 gap-4 border-t border-border pt-6 sm:grid-cols-3 sm:gap-6">
              {VERIFIED_HIGHLIGHTS.map((item) => (
                <div key={item.title} className="min-w-0">
                  <p className="font-heading text-sm font-bold text-heading">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted-text">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column — Authentic Product & Cloud Engineering Presentation */}
          <motion.div {...rightMotion} className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-border bg-background shadow-[0_20px_50px_-15px_rgba(15,23,42,0.1)]">
              {/* Top Application Chrome */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface-soft px-4 py-3 sm:px-5">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="size-2.5 rounded-full bg-border" />
                    <span className="size-2.5 rounded-full bg-border" />
                    <span className="size-2.5 rounded-full bg-border" />
                  </div>
                  <span className="h-4 w-px bg-border" aria-hidden="true" />
                  <div className="flex items-center gap-1.5 font-mono text-xs font-medium text-heading">
                    <Terminal className="size-3.5 text-brand" aria-hidden="true" />
                    <span>anzney / platform-core</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-md border border-border bg-background px-2 py-0.5 font-mono text-[11px] font-medium text-muted-text">
                    <GitBranch className="size-3 text-heading" aria-hidden="true" />
                    <span>main</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-light px-2.5 py-0.5 font-heading text-[11px] font-semibold text-brand-dark">
                    <span className="size-1.5 rounded-full bg-brand" aria-hidden="true" />
                    <span>Production</span>
                  </span>
                </div>
              </div>

              {/* Workspace Body */}
              <div className="space-y-4 p-4 sm:p-6">
                {/* 3-Node System Architecture Strip */}
                <div className="rounded-xl border border-border bg-surface-soft p-4">
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="font-heading text-xs font-semibold uppercase tracking-wider text-muted-text">
                      System Architecture
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-heading">
                      <Globe className="size-3.5 text-brand" aria-hidden="true" />
                      <span>Global Edge Delivery</span>
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div className="rounded-lg border border-border bg-background p-3">
                      <div className="flex items-center justify-between">
                        <Code2 className="size-4 text-brand" aria-hidden="true" />
                        <span className="font-mono text-[10px] font-semibold uppercase text-muted-text">
                          Frontend
                        </span>
                      </div>
                      <p className="mt-2 font-heading text-xs font-bold text-heading sm:text-sm">
                        Web Platform
                      </p>
                      <p className="mt-0.5 text-[11px] text-muted-text">
                        Next.js &amp; TypeScript
                      </p>
                    </div>

                    <div className="rounded-lg border border-brand/35 bg-background p-3">
                      <div className="flex items-center justify-between">
                        <Cpu className="size-4 text-brand" aria-hidden="true" />
                        <span className="font-mono text-[10px] font-semibold uppercase text-brand-dark">
                          Intelligence
                        </span>
                      </div>
                      <p className="mt-2 font-heading text-xs font-bold text-heading sm:text-sm">
                        AI Workflows
                      </p>
                      <p className="mt-0.5 text-[11px] text-muted-text">
                        RAG &amp; Enterprise APIs
                      </p>
                    </div>

                    <div className="rounded-lg border border-border bg-background p-3">
                      <div className="flex items-center justify-between">
                        <Cloud className="size-4 text-brand" aria-hidden="true" />
                        <span className="font-mono text-[10px] font-semibold uppercase text-muted-text">
                          Infra
                        </span>
                      </div>
                      <p className="mt-2 font-heading text-xs font-bold text-heading sm:text-sm">
                        Cloud &amp; DevOps
                      </p>
                      <p className="mt-0.5 text-[11px] text-muted-text">
                        Kubernetes &amp; CI/CD
                      </p>
                    </div>
                  </div>
                </div>

                {/* Lower Two-Panel Engineering Spec + Release Verification */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                  {/* Code Configuration Panel */}
                  <div className="overflow-x-auto rounded-xl bg-dark-surface p-4 font-mono text-xs leading-relaxed text-white/90 sm:col-span-7">
                    <div className="mb-2 flex items-center justify-between border-b border-white/10 pb-2 text-[11px] text-white/55">
                      <span>anzney.config.ts</span>
                      <span>TypeScript</span>
                    </div>
                    <pre className="whitespace-pre text-[11px] sm:text-xs">
                      <code>
                        <span className="text-brand-light">export const</span>{" "}
                        <span className="text-white">delivery</span> = {"{\n"}
                        {"  "}services: [
                        <span className="text-brand">&quot;Web&quot;</span>,{" "}
                        <span className="text-brand">&quot;AI&quot;</span>,{" "}
                        <span className="text-brand">&quot;DevOps&quot;</span>
                        ],{"\n"}
                        {"  "}teams:{" "}
                        <span className="text-brand">
                          &quot;Dedicated Developers&quot;
                        </span>
                        ,{"\n"}
                        {"  "}regions: [
                        <span className="text-brand-light">&quot;IN&quot;</span>
                        ,{" "}
                        <span className="text-brand-light">&quot;UAE&quot;</span>
                        ,{" "}
                        <span className="text-brand-light">&quot;KSA&quot;</span>
                        ],{"\n"}
                        {"};"}
                      </code>
                    </pre>
                  </div>

                  {/* Engineering Standards Checklist */}
                  <div className="flex flex-col justify-between rounded-xl border border-border bg-background p-4 sm:col-span-5">
                    <div className="mb-3 flex items-center gap-2">
                      <ShieldCheck
                        className="size-4 shrink-0 text-brand"
                        aria-hidden="true"
                      />
                      <span className="font-heading text-xs font-bold text-heading">
                        Engineering Standards
                      </span>
                    </div>
                    <ul className="space-y-2.5">
                      {PIPELINE_CHECKS.map((check) => (
                        <li
                          key={check}
                          className="flex items-start gap-2 text-xs font-medium text-body"
                        >
                          <span className="mt-0.5 inline-flex size-4 shrink-0 items-center justify-center rounded-full bg-brand-light text-brand-dark">
                            <Check className="size-2.5" aria-hidden="true" />
                          </span>
                          <span>{check}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Clean Status Footer */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-surface-soft px-4 py-3 text-xs text-muted-text sm:px-5">
                <span className="font-medium text-heading">
                  Anzney Technovation &bull; Software Engineering &amp; Digital
                  Growth
                </span>
                <span className="font-mono text-[11px] text-brand-dark">
                  IST / GST / AST Aligned
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
