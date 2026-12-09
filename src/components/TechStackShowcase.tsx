"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CloudCog, Code2, Cpu, TrendingUp } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

const STACK_CATEGORIES = [
  {
    id: "web",
    label: "Web & Product",
    icon: Code2,
    summary:
      "Server-rendered React architectures, strict TypeScript systems, and accessible design tokens engineered for sub-second loads.",
    tools: [
      { name: "Next.js 16 (App Router)", role: "SSR, Streaming & Edge Routing" },
      { name: "React 19 & TypeScript", role: "Type-Safe Component Architecture" },
      { name: "Tailwind CSS & shadcn/ui", role: "Accessible Design Systems" },
      { name: "Node.js & NestJS", role: "Scalable REST & GraphQL APIs" },
      { name: "Bilingual EN / AR RTL", role: "GCC Storefronts & Portals" },
      { name: "PostgreSQL & Redis", role: "Transactional & Cache Layers" },
    ],
  },
  {
    id: "cloud",
    label: "Cloud & DevOps",
    icon: CloudCog,
    summary:
      "Automated CI/CD delivery pipelines, reproducible Infrastructure as Code, and multi-region Middle East & global cloud hosting.",
    tools: [
      { name: "AWS, Azure & GCP", role: "Multi-Region Cloud Foundations" },
      { name: "Kubernetes (EKS / AKS)", role: "Auto-Scaling Container Clusters" },
      { name: "Terraform & Pulumi", role: "Versioned Infrastructure as Code" },
      { name: "GitHub Actions & GitLab", role: "Zero-Downtime CI/CD Pipelines" },
      { name: "Grafana & Datadog", role: "SLO Alerts & Full Observability" },
      { name: "Cloudflare WAF & FinOps", role: "Security & Spend Optimization" },
    ],
  },
  {
    id: "ai",
    label: "AI & Data",
    icon: Cpu,
    summary:
      "Production-grade enterprise AI workflows built with strict data boundaries, retrieval citations, and human-in-the-loop governance.",
    tools: [
      { name: "Gemini & Enterprise LLMs", role: "Reasoning & Workflow Copilots" },
      { name: "Private RAG Pipelines", role: "Document & Knowledge Search" },
      { name: "Python & FastAPI", role: "High-Throughput AI Microservices" },
      { name: "Vector Databases", role: "Hybrid Semantic + Keyword Indexing" },
      { name: "Guardrails & Eval Suites", role: "PII Redaction & Accuracy Checks" },
      { name: "Agentic Triage Flows", role: "Support & Ops Automation" },
    ],
  },
  {
    id: "growth",
    label: "Growth & QA",
    icon: TrendingUp,
    summary:
      "Engineering-backed technical SEO, localized GCC acquisition campaigns, and automated regression pipelines.",
    tools: [
      { name: "Technical & Schema SEO", role: "JSON-LD, Hreflang & Crawl Health" },
      { name: "Core Web Vitals Tuning", role: "LCP, INP & CLS Optimization" },
      { name: "GA4 & Server Attribution", role: "CRM Pipeline Visibility" },
      { name: "Google & LinkedIn Ads", role: "High-Intent B2B Demand Gen" },
      { name: "Playwright & Vitest", role: "Automated E2E Regression QA" },
      { name: "WCAG AA Audits", role: "Inclusive Keyboard & Screen Readers" },
    ],
  },
] as const;

export function TechStackShowcase() {
  const [activeId, setActiveId] = React.useState<string>("web");
  const prefersReducedMotion = useReducedMotion();

  const activeCategory =
    STACK_CATEGORIES.find((cat) => cat.id === activeId) ?? STACK_CATEGORIES[0];

  return (
    <section
      aria-labelledby="tech-stack-heading"
      className="section-padding border-b border-border bg-background"
    >
      <div className="container-main">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="rounded-3xl border border-border bg-surface-soft bg-tech-grid p-5 sm:p-8 lg:p-10"
        >
          <div className="mb-6 flex flex-col items-start justify-between gap-4 lg:mb-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center rounded-full border border-brand/20 bg-brand-light px-3.5 py-1 font-heading text-xs font-semibold uppercase tracking-wider text-brand-dark">
                Technology Ecosystem
              </span>
              <h2
                id="tech-stack-heading"
                className="mt-3 font-heading text-2xl font-bold leading-tight text-heading sm:text-3xl lg:text-4xl"
              >
                Modern Stack Built for{" "}
                <span className="text-brand">Production Scale</span>
              </h2>
            </div>
            <p className="max-w-md text-base leading-relaxed text-body">
              Explore the frameworks, cloud tooling, and AI platforms our senior
              engineers ship with every day.
            </p>
          </div>

          <Tabs
            value={activeId}
            onValueChange={(val) => setActiveId(String(val))}
            className="w-full gap-6"
          >
            <TabsList
              aria-label="Filter technology stack by discipline"
              className="w-full justify-start bg-background sm:w-fit"
            >
              {STACK_CATEGORIES.map((cat) => {
                const Icon = cat.icon;
                const isActive = activeId === cat.id;
                return (
                  <TabsTrigger
                    key={cat.id}
                    value={cat.id}
                    className={cn(
                      "relative min-h-[44px] flex-1 gap-2 overflow-hidden bg-transparent data-[active]:bg-transparent data-[active]:shadow-none sm:flex-initial",
                      isActive ? "text-brand-dark" : "text-body"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId={
                          prefersReducedMotion ? undefined : "tech-stack-pill"
                        }
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        aria-hidden="true"
                        className="absolute inset-0 rounded-xl border border-brand/20 bg-brand-light shadow-2xs"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-2">
                      <Icon className="size-4 shrink-0" aria-hidden="true" />
                      <span>{cat.label}</span>
                    </span>
                  </TabsTrigger>
                );
              })}
            </TabsList>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory.id}
                initial={
                  prefersReducedMotion ? false : { opacity: 0, y: 10 }
                }
                animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: EASE }}
                className="space-y-5"
              >
                <p className="max-w-prose text-base leading-relaxed text-body">
                  {activeCategory.summary}
                </p>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {activeCategory.tools.map((tool, idx) => (
                    <motion.div
                      key={tool.name}
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 10 }
                      }
                      animate={
                        prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
                      }
                      transition={{
                        duration: 0.25,
                        delay: prefersReducedMotion ? 0 : idx * 0.03,
                        ease: EASE,
                      }}
                      whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                      className="flex flex-col justify-between gap-1 rounded-2xl border border-border bg-background p-4 transition-colors hover:border-brand/40 sm:p-5"
                    >
                      <p className="font-heading text-base font-bold text-heading">
                        {tool.name}
                      </p>
                      <p className="text-sm text-muted-text">{tool.role}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </Tabs>
        </motion.div>
      </div>
    </section>
  );
}
