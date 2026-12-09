import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  id?: string;
  eyebrow?: string;
  title: string;
  accentWord?: string;
  description?: string;
  align?: "center" | "left";
  className?: string;
}

export function SectionHeading({
  id,
  eyebrow = "Anzney Technovation",
  title,
  accentWord,
  description,
  align = "center",
  className,
}: SectionHeadingProps) {
  const renderTitle = () => {
    if (!accentWord || !title.includes(accentWord)) {
      return title;
    }
    const parts = title.split(accentWord);
    return (
      <>
        {parts[0]}
        <span className="text-brand">{accentWord}</span>
        {parts.slice(1).join(accentWord)}
      </>
    );
  };

  return (
    <div
      className={cn(
        "mb-6 flex flex-col gap-2.5 sm:mb-8",
        align === "center"
          ? "mx-auto max-w-2xl items-center text-center"
          : "max-w-2xl items-start text-left",
        className
      )}
    >
      {eyebrow && (
        <span className="inline-flex items-center rounded-full border border-brand/20 bg-brand-light px-3.5 py-1 font-heading text-xs font-semibold uppercase tracking-wider text-brand-dark">
          {eyebrow}
        </span>
      )}
      <h2
        id={id}
        className="font-heading text-2xl font-bold leading-tight text-heading sm:text-3xl lg:text-4xl"
      >
        {renderTitle()}
      </h2>
      {description && (
        <p className="max-w-prose text-base leading-relaxed text-body">
          {description}
        </p>
      )}
    </div>
  );
}
