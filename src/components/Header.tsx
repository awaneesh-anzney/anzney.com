"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu } from "lucide-react";
import { NAV_ITEMS } from "@/data/site-data";
import { cn } from "@/lib/utils";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

interface HeaderProps {
  ctaLabel?: string;
  ctaHref?: string;
}

export function Header({
  ctaLabel = "Contact Us",
  ctaHref = "/contact",
}: HeaderProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-200",
        scrolled
          ? "border-b border-border bg-background/95 shadow-xs backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="container-main flex h-18 items-center justify-between gap-6 lg:h-20">
        {/* Brand logo */}
        <Link
          href="/"
          className="inline-flex shrink-0 items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          aria-label="Anzney Technovation Home"
        >
          <Image
            src="/images/logo.svg"
            alt="Anzney Technovation logo"
            width={196}
            height={38}
            priority
            className="h-9 w-auto"
          />
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-full px-4 py-2 font-heading text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand",
                  active
                    ? "bg-brand-light text-brand-dark"
                    : "text-heading hover:bg-surface-soft hover:text-brand"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA + Mobile Drawer Trigger */}
        <div className="flex items-center gap-3">
          <Link
            href={ctaHref}
            className="btn-primary-pill hidden px-5 py-2.5 text-sm md:inline-flex"
          >
            <span>{ctaLabel}</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              aria-label="Open navigation menu"
              className="inline-flex size-10 cursor-pointer items-center justify-center rounded-xl border border-border bg-background text-heading transition-colors hover:border-brand/40 hover:bg-surface-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand md:hidden"
            >
              <Menu className="size-5" aria-hidden="true" />
            </SheetTrigger>
            <SheetContent side="right" className="justify-between">
              <div>
                <SheetHeader className="border-b border-border pb-4 text-left">
                  <SheetTitle className="sr-only">
                    Anzney Technovation Navigation
                  </SheetTitle>
                  <SheetDescription className="sr-only">
                    Primary site links and contact call to action
                  </SheetDescription>
                  <Image
                    src="/images/logo.svg"
                    alt="Anzney Technovation logo"
                    width={175}
                    height={34}
                    className="h-8 w-auto"
                  />
                </SheetHeader>

                <nav
                  aria-label="Mobile navigation"
                  className="mt-6 flex flex-col gap-1.5"
                >
                  {NAV_ITEMS.map((item) => {
                    const active = isActive(item.href);
                    return (
                      <SheetClose
                        key={item.href}
                        render={
                          <Link
                            href={item.href}
                            aria-current={active ? "page" : undefined}
                            className={cn(
                              "rounded-xl px-4 py-3 font-heading text-base font-semibold transition-colors",
                              active
                                ? "bg-brand-light text-brand-dark"
                                : "text-heading hover:bg-surface-soft hover:text-brand"
                            )}
                          >
                            {item.label}
                          </Link>
                        }
                      />
                    );
                  })}
                </nav>
              </div>

              <div className="border-t border-border pt-5">
                <p className="mb-4 text-xs font-medium text-muted-text">
                  Serving India • UAE • Saudi Arabia
                </p>
                <SheetClose
                  render={
                    <Link
                      href={ctaHref}
                      className="btn-primary-pill w-full px-5 py-3 text-sm"
                    >
                      <span>{ctaLabel}</span>
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  }
                />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
