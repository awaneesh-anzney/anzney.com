import {
  Award,
  Cpu,
  Gauge,
  Globe,
  Layers,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";

const FEATURE_ICONS = {
  Sparkles,
  Globe,
  Award,
  ShieldCheck,
  Zap,
  Layers,
  Gauge,
  Cpu,
  Users,
  TrendingUp,
};

export type FeatureIconName = keyof typeof FEATURE_ICONS;

interface FeatureCardProps {
  title: string;
  description: string;
  iconName?: FeatureIconName;
  indexLabel?: string;
  className?: string;
}

export function FeatureCard({
  title,
  description,
  iconName = "Sparkles",
  indexLabel,
  className,
}: FeatureCardProps) {
  const Icon = FEATURE_ICONS[iconName];

  return (
    <div
      className={cn(
        "brand-card group relative flex flex-col gap-4 overflow-hidden p-5 sm:p-6",
        className
      )}
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 bg-brand/0 transition-colors duration-200 group-hover:bg-brand"
      />
      <div className="flex items-center justify-between">
        <div className="inline-flex size-11 items-center justify-center rounded-xl bg-brand-light text-brand-dark transition-colors group-hover:bg-brand group-hover:text-white">
          <Icon className="size-5" aria-hidden="true" />
        </div>
        {indexLabel && (
          <span className="font-heading text-xs font-extrabold tracking-wider text-muted-text">
            {indexLabel}
          </span>
        )}
      </div>
      <div>
        <h3 className="font-heading text-lg font-bold text-heading sm:text-xl">
          {title}
        </h3>
        <p className="mt-2 text-base leading-relaxed text-body">{description}</p>
      </div>
    </div>
  );
}
