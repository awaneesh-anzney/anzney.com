import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[75svh] items-center bg-surface-soft py-12 sm:py-16 lg:py-20">
      <div className="container-main flex flex-col items-center text-center">
        <span className="inline-flex items-center rounded-full border border-brand/20 bg-brand-light px-4 py-1 font-heading text-xs font-bold uppercase tracking-widest text-brand-dark">
          404 &mdash; Page Not Found
        </span>
        <h1 className="mt-5 font-heading text-3xl font-bold leading-tight text-heading sm:text-4xl lg:text-5xl xl:text-6xl">
          This Route Does Not Exist
        </h1>
        <p className="mx-auto mt-4 max-w-prose text-base leading-relaxed text-body">
          The page you are looking for may have moved or been renamed. Explore
          our services or return to the Anzney Technovation home page.
        </p>

        <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4">
          <Link
            href="/"
            className="btn-primary-pill min-h-[48px] w-full sm:w-auto"
          >
            <ArrowLeft className="size-4 shrink-0" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/services"
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-border bg-background px-6 py-3 font-heading text-sm font-semibold text-heading transition-colors hover:border-brand hover:text-brand focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand/30 sm:w-auto sm:px-8 sm:py-3.5 sm:text-base"
          >
            <span>Explore Services</span>
            <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
