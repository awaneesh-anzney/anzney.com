import { CloudCog, Code2, Cpu, TrendingUp } from "lucide-react";

const STACK_GROUPS = [
  {
    title: "Web & Product Engineering",
    icon: Code2,
    items: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Node.js"],
  },
  {
    title: "Cloud, DevOps & SRE",
    icon: CloudCog,
    items: ["AWS & Azure", "Kubernetes", "Terraform", "Docker", "GitHub Actions"],
  },
  {
    title: "AI & Data Systems",
    icon: Cpu,
    items: ["Gemini & LLMs", "Private RAG", "Python / FastAPI", "PostgreSQL", "Redis"],
  },
  {
    title: "Growth, SEO & Quality",
    icon: TrendingUp,
    items: ["Technical SEO", "GA4 Attribution", "Playwright QA", "Core Web Vitals", "RTL UI"],
  },
];

export function TechStackShowcase() {
  return (
    <section
      aria-labelledby="tech-stack-heading"
      className="section-padding border-b border-border bg-background bg-tech-grid"
    >
      <div className="container-main">
        <div className="mb-6 flex flex-col items-start justify-between gap-4 sm:mb-8 lg:flex-row lg:items-end">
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
            Proven frameworks, cloud-native automation, and AI tooling chosen
            for speed, security, and maintainability.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STACK_GROUPS.map((group) => {
            const Icon = group.icon;
            return (
              <div
                key={group.title}
                className="brand-card flex flex-col gap-4 p-5 sm:p-6"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-light text-brand-dark">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-heading text-base font-bold text-heading sm:text-lg">
                    {group.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-border bg-surface-soft px-2.5 py-1 text-xs font-semibold text-heading"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
