"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PRODUCTS_LIST, type ProductItem } from "@/data/site-data";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface ProductCatalogProps {
  products?: ProductItem[];
}

const CATEGORIES = [
  { value: "all", label: "All Products" },
  { value: "ai", label: "AI & Automation" },
  { value: "cloud", label: "Cloud & DevOps" },
  { value: "growth", label: "Commerce & Growth" },
] as const;

export function ProductCatalog({
  products = PRODUCTS_LIST,
}: ProductCatalogProps) {
  return (
    <Tabs defaultValue="all" className="w-full">
      <div className="mb-10 flex justify-start sm:justify-center">
        <TabsList aria-label="Filter products by category">
          {CATEGORIES.map((cat) => (
            <TabsTrigger key={cat.value} value={cat.value}>
              {cat.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>

      {CATEGORIES.map((cat) => {
        const filtered =
          cat.value === "all"
            ? products
            : products.filter((item) => item.category === cat.value);

        return (
          <TabsContent key={cat.value} value={cat.value}>
            <div className="space-y-10">
              {filtered.map((product, idx) => (
                <article
                  key={product.id}
                  className="brand-card overflow-hidden p-6 sm:p-8 lg:p-10"
                >
                  <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                    <div
                      className={
                        idx % 2 === 1
                          ? "lg:order-2 lg:col-span-6"
                          : "lg:col-span-6"
                      }
                    >
                      <div className="relative aspect-[3/2] overflow-hidden rounded-2xl border border-border bg-surface-soft">
                        {/* Required image: {product.imageNote} */}
                        <Image
                          src={product.image}
                          alt={product.imageAlt}
                          width={960}
                          height={640}
                          loading="lazy"
                          sizes="(max-width: 1024px) 100vw, 540px"
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute top-4 left-4 rounded-full border border-border bg-background/95 px-3.5 py-1 font-heading text-xs font-semibold text-brand-dark shadow-xs">
                          {product.categoryLabel}
                        </div>
                      </div>
                    </div>

                    <div
                      className={
                        idx % 2 === 1
                          ? "lg:order-1 lg:col-span-6"
                          : "lg:col-span-6"
                      }
                    >
                      <Badge variant="default" className="mb-3">
                        {product.categoryLabel}
                      </Badge>
                      <h3 className="font-heading text-2xl font-bold text-heading sm:text-3xl">
                        {product.name}
                      </h3>
                      <p className="mt-1.5 font-heading text-base font-semibold text-brand-dark">
                        {product.tagline}
                      </p>
                      <p className="mt-4 text-base leading-relaxed text-body">
                        {product.description}
                      </p>

                      <ul className="mt-6 space-y-2.5 border-t border-border pt-5">
                        {product.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2.5 text-sm font-medium text-heading"
                          >
                            <CheckCircle2
                              className="mt-0.5 size-4 shrink-0 text-brand"
                              aria-hidden="true"
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-7">
                        <Link
                          href={product.ctaHref}
                          className="btn-primary-pill px-6 py-3 text-sm"
                        >
                          <span>{product.ctaLabel}</span>
                          <ArrowRight className="size-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </TabsContent>
        );
      })}
    </Tabs>
  );
}
