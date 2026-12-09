"use client";

import { motion, useReducedMotion } from "framer-motion";
import { PROCESS_STEPS } from "@/data/site-data";
import { cn } from "@/lib/utils";

export interface ProcessStepItem {
  step: string;
  title: string;
  description: string;
}

interface ProcessStepsProps {
  steps?: ProcessStepItem[];
  columns?: 4 | 5;
  className?: string;
}

export function ProcessSteps({
  steps = PROCESS_STEPS,
  columns = 5,
  className,
}: ProcessStepsProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative">
      {/* Desktop horizontal connector track */}
      <div
        aria-hidden="true"
        className="absolute top-11 right-10 left-10 hidden h-px bg-border lg:block"
      />
      <ol
        className={cn(
          "relative grid grid-cols-1 gap-6 md:grid-cols-2",
          columns === 4 ? "lg:grid-cols-4" : "lg:grid-cols-5",
          className
        )}
      >
        {steps.map((item, idx) => {
          const CardWrapper = prefersReducedMotion ? "li" : motion.li;
          const motionProps = prefersReducedMotion
            ? {}
            : {
                initial: { opacity: 0, y: 16 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: true, amount: 0.15 },
                transition: {
                  duration: 0.5,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1] as const,
                },
              };

          return (
            <CardWrapper
              key={item.step}
              {...motionProps}
              className="brand-card relative flex flex-col p-5 sm:p-6"
            >
              <div className="mb-4 flex items-center gap-3">
                <span className="relative z-10 inline-flex size-10 shrink-0 items-center justify-center rounded-full border-2 border-brand/25 bg-brand-light font-heading text-sm font-extrabold text-brand-dark">
                  {item.step}
                </span>
                <span className="font-heading text-xs font-semibold uppercase tracking-wider text-muted-text">
                  Phase {idx + 1}
                </span>
              </div>
              <h3 className="font-heading text-lg font-bold text-heading sm:text-xl">
                {item.title}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-body">
                {item.description}
              </p>
            </CardWrapper>
          );
        })}
      </ol>
    </div>
  );
}
