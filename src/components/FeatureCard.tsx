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
  className?: string;
}

export function FeatureCard({
  title,
  description,
  iconName = "Sparkles",
  className,
}: FeatureCardProps) {
  const Icon = FEATURE_ICONS[iconName];

  return (
    <div className={cn("brand-card flex flex-col gap-4 p-5 sm:p-6", className)}>
      <div className="inline-flex size-11 items-center justify-center rounded-xl bg-brand-light text-brand-dark">
        <Icon className="size-5" aria-hidden="true" />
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
