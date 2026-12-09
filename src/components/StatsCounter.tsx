"use client";

import * as React from "react";
import { useReducedMotion } from "framer-motion";
import { STATS_ITEMS } from "@/data/site-data";

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
  detail: string;
}

interface StatsCounterProps {
  items?: StatItem[];
}

function AnimatedNumber({
  target,
  suffix,
  start,
  reducedMotion,
}: {
  target: number;
  suffix: string;
  start: boolean;
  reducedMotion: boolean;
}) {
  const [animatedValue, setAnimatedValue] = React.useState(0);

  React.useEffect(() => {
    if (!start || reducedMotion) {
      return;
    }

    let rafId = 0;
    const duration = 900;
    const startTime = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimatedValue(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, start, reducedMotion]);

  const display = !start || reducedMotion ? target : animatedValue;

  return (
    <span>
      {display}
      {suffix}
    </span>
  );
}

export function StatsCounter({ items = STATS_ITEMS }: StatsCounterProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [visible, setVisible] = React.useState(false);
  const prefersReducedMotion = Boolean(useReducedMotion());

  React.useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="grid grid-cols-2 gap-6 lg:grid-cols-4"
    >
      {items.map((stat) => (
        <div
          key={stat.label}
          className="rounded-2xl border border-white/10 border-t-2 border-t-brand/80 bg-white/5 p-4 backdrop-blur-xs transition-colors hover:bg-white/[0.08] sm:p-6"
        >
          <p className="font-heading text-2xl font-extrabold text-brand sm:text-3xl lg:text-4xl">
            <AnimatedNumber
              target={stat.value}
              suffix={stat.suffix}
              start={visible}
              reducedMotion={prefersReducedMotion}
            />
          </p>
          <p className="mt-2 font-heading text-sm font-bold text-white sm:text-base">
            {stat.label}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-white/75 sm:text-sm">
            {stat.detail}
          </p>
        </div>
      ))}
    </div>
  );
}
