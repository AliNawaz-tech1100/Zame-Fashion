"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { promoBanners } from "@/data/products";
import { cn } from "@/lib/utils";

export function PromoBanners() {
  return (
    <section className="py-6 lg:py-10 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-4 sm:space-y-5">
        {promoBanners.map((banner, index) => (
          <div
            key={banner.id}
            className={cn(
              "grid overflow-hidden rounded-card shadow-card sm:grid-cols-2",
              index % 2 === 1 ? "bg-[#f3ddd3]" : "bg-[#f7e8dd]"
            )}
          >
            <div className={cn("relative h-44 sm:h-56 lg:h-64", index % 2 === 1 && "sm:order-2")}>
              <img
                src={banner.desktopImage}
                alt={banner.heading}
                className="absolute inset-0 h-full w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="flex flex-col items-start justify-center gap-2 p-5 sm:p-8 lg:p-10">
              {banner.badge && (
                <span className="inline-block rounded-pill bg-charcoal px-3 py-1 font-body text-[11px] font-semibold uppercase tracking-wider text-white">
                  {banner.badge}
                </span>
              )}
              <h2 className="font-display text-3xl font-bold leading-tight text-charcoal sm:text-4xl">
                {banner.heading}
              </h2>
              <p className="font-body text-base font-medium leading-relaxed text-charcoal/80 sm:text-lg">
                {banner.description}
              </p>
              <Link
                href={banner.ctaLink}
                className="mt-2 inline-flex min-h-11 items-center gap-2 rounded-pill bg-charcoal px-6 py-2.5 font-body text-sm font-semibold text-white transition-colors hover:bg-gold-dark"
              >
                {banner.cta} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
