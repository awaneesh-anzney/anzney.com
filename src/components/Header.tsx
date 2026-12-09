"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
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
  const prefersReducedMotion = useReducedMotion();

  React.useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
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
        "sticky top-0 z-50 w-full transition-all duration-200",
        scrolled
          ? "border-b border-border/80 bg-background/90 shadow-[0_1px_12px_-4px_rgba(15,23,42,0.08)] backdrop-blur-md"
          : "border-b border-border/40 bg-surface-soft/85 backdrop-blur-xs"
      )}
    >
      <div className="container-main flex h-16 items-center justify-between gap-4 lg:h-[68px]">
        {/* Left — Brand Logo */}
        <div className="flex items-center lg:flex-1">
          <Link
            href="/"
            className="inline-flex shrink-0 items-center rounded-md py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            aria-label="Anzney Technovation Home"
          >
            <Image
              src="/images/logo.png"
              alt="Anzney Technovation"
              width={823}
              height={480}
              sizes="(max-width: 1024px) 130px, 150px"
              className="h-9 w-auto sm:h-10 lg:h-11"
            />
          </Link>
        </div>

        {/* Center — Desktop Navigation Links */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center justify-center gap-7 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative inline-flex h-10 items-center px-1 font-sans text-sm font-medium tracking-[-0.01em] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:rounded-sm",
                  active
                    ? "text-heading font-semibold"
                    : "text-body hover:text-heading"
                )}
              >
                <span>{item.label}</span>
                {active && (
                  <motion.span
                    layoutId={
                      prefersReducedMotion ? undefined : "navbar-active-line"
                    }
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 36,
                    }}
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-brand"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right — Primary CTA & Mobile Trigger */}
        <div className="flex items-center justify-end gap-2 lg:flex-1">
          <Link
            href={ctaHref}
            className="group hidden h-10 items-center justify-center gap-1.5 rounded-full bg-brand px-5 font-heading text-sm font-medium text-white transition-colors duration-150 hover:bg-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 lg:inline-flex"
          >
            <span>{ctaLabel}</span>
            <ArrowRight
              className="size-3.5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              aria-label="Open menu"
              className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-lg border border-border/80 bg-background/80 text-heading transition-colors hover:border-heading/25 hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand lg:hidden"
            >
              <Menu className="size-5" aria-hidden="true" />
            </SheetTrigger>
            <SheetContent side="right" className="justify-between p-5 sm:p-6">
              <div>
                <SheetHeader className="border-b border-border pb-4 text-left">
                  <SheetTitle className="sr-only">
                    Anzney Technovation Navigation
                  </SheetTitle>
                  <SheetDescription className="sr-only">
                    Site navigation links and contact action
                  </SheetDescription>
                  <Link
                    href="/"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex w-fit items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                  >
                    <Image
                      src="/images/logo.png"
                      alt="Anzney Technovation"
                      width={823}
                      height={480}
                      sizes="130px"
                      className="h-9 w-auto"
                    />
                  </Link>
                </SheetHeader>

                <nav
                  aria-label="Mobile navigation"
                  className="mt-5 flex flex-col divide-y divide-border/60"
                >
                  {NAV_ITEMS.map((item) => {
                    const active = isActive(item.href);
                    return (
                      <SheetClose
                        key={item.href}
                        render={
                          <Link
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            aria-current={active ? "page" : undefined}
                            className={cn(
                              "relative flex min-h-[48px] w-full items-center justify-between py-3 pl-3 font-sans text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand",
                              active
                                ? "font-semibold text-heading"
                                : "font-medium text-body hover:text-heading"
                            )}
                          >
                            {active && (
                              <span
                                aria-hidden="true"
                                className="absolute top-2.5 bottom-2.5 left-0 w-[2px] rounded-full bg-brand"
                              />
                            )}
                            <span>{item.label}</span>
                          </Link>
                        }
                      />
                    );
                  })}
                </nav>
              </div>

              <div className="border-t border-border pt-5">
                <p className="mb-3.5 text-xs font-medium text-muted-text">
                  India &bull; UAE &bull; Saudi Arabia
                </p>
                <SheetClose
                  render={
                    <Link
                      href={ctaHref}
                      onClick={() => setMobileOpen(false)}
                      className="group inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-brand px-5 py-3 font-heading text-sm font-medium text-white transition-colors duration-150 hover:bg-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
                    >
                      <span>{ctaLabel}</span>
                      <ArrowRight
                        className="size-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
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
