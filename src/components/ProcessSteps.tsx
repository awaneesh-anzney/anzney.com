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
    <ol
      className={cn(
        "grid gap-5 sm:grid-cols-2",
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
              viewport: { once: true, amount: 0.2 },
              transition: {
                duration: 0.4,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1] as const,
              },
            };

        return (
          <CardWrapper
            key={item.step}
            {...motionProps}
            className="brand-card relative flex flex-col p-6"
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="inline-flex size-10 items-center justify-center rounded-full bg-brand-light font-heading text-sm font-extrabold text-brand-dark">
                {item.step}
              </span>
              {idx < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="hidden h-px flex-1 bg-border ml-3 lg:block"
                />
              )}
            </div>
            <h3 className="font-heading text-lg font-bold text-heading">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-body">
              {item.description}
            </p>
          </CardWrapper>
        );
      })}
    </ol>
  );
}
