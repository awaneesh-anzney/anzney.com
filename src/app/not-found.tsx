import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[75vh] items-center bg-surface-soft pt-28 pb-20">
      <div className="container-main text-center">
        <span className="inline-flex items-center rounded-full border border-brand/20 bg-brand-light px-4 py-1 font-heading text-xs font-bold uppercase tracking-widest text-brand-dark">
          404 &mdash; Page Not Found
        </span>
        <h1 className="mt-5 font-heading text-4xl font-extrabold text-heading sm:text-6xl">
          This Route Does Not Exist
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-body sm:text-lg">
          The page you are looking for may have moved or been renamed. Explore
          our services or return to the Anzney Technovation home page.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="btn-primary-pill px-7 py-3.5 text-sm sm:text-base"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-3.5 font-heading text-sm font-semibold text-heading transition-colors hover:border-brand hover:text-brand sm:text-base"
          >
            <span>Explore Services</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
