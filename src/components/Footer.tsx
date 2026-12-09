import Link from "next/link";
import Image from "next/image";
import { Globe, Mail, MapPin, Phone } from "lucide-react";
import { NAV_ITEMS, SERVICES_OVERVIEW, SITE_INFO } from "@/data/site-data";

export function Footer() {
  return (
    <footer className="bg-dark-surface text-white">
      <div className="container-main py-10 sm:py-12">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand summary */}
          <div className="flex flex-col items-start gap-4">
            <Link
              href="/"
              className="inline-flex items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              aria-label="Anzney Technovation Home"
            >
              <Image
                src="/images/logo.png"
                alt="Anzney Technovation logo"
                width={823}
                height={480}
                loading="lazy"
                sizes="(max-width: 1024px) 140px, 180px"
                className="h-10 w-auto lg:h-12"
              />
            </Link>
            <p className="max-w-prose text-sm leading-relaxed text-white/75">
              {SITE_INFO.tagline}. We engineer scalable web platforms, dedicated
              development pods, resilient DevOps pipelines, and measurable
              digital growth for ambitious enterprises worldwide.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-brand-light">
              <Globe className="size-3.5 shrink-0 text-brand" aria-hidden="true" />
              <span>{SITE_INFO.servingLine}</span>
            </div>

            <div className="flex items-center gap-3 pt-1">
              <a
                href={SITE_INFO.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Anzney Technovation on LinkedIn"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-brand hover:bg-brand hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                <svg className="size-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
              <a
                href={SITE_INFO.social.x}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Anzney Technovation on X"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-brand hover:bg-brand hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                <svg className="size-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href={SITE_INFO.social.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Anzney Technovation on GitHub"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-brand hover:bg-brand hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                <svg className="size-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h2>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm text-white/75">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[36px] items-center transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/contact"
                  className="inline-flex min-h-[36px] items-center transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services links */}
          <div>
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Services
            </h2>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm text-white/75">
              {SERVICES_OVERVIEW.slice(0, 4).map((service) => (
                <li key={service.id}>
                  <Link
                    href={service.href}
                    className="inline-flex min-h-[36px] items-center transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/services"
                  className="inline-flex min-h-[36px] items-center transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                >
                  All IT Solutions
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Global Contact
            </h2>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-white/75">
              <li className="flex items-start gap-2.5 break-words">
                <Mail className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                <span className="min-w-0 break-all">{SITE_INFO.email}</span>
              </li>
              <li className="flex items-start gap-2.5 break-words">
                <Phone className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                <span className="min-w-0 break-words">{SITE_INFO.phone}</span>
              </li>
              <li className="flex items-start gap-2.5 break-words">
                <MapPin className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                <span className="min-w-0 break-words">
                  [ADDRESS] &mdash; India &bull; UAE &bull; Saudi Arabia
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/65 sm:mt-12 sm:flex-row sm:items-center">
          <p>&copy; 2026 {SITE_INFO.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link
              href="/privacy-policy"
              className="inline-flex min-h-[36px] items-center transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="inline-flex min-h-[36px] items-center transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
