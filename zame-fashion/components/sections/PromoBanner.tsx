"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { promoBanners } from "@/data/products";

export function PromoBanners() {
  return (
    <section className="bg-cream py-6 lg:py-10">
      <div className="mx-auto max-w-7xl space-y-5 px-4 sm:px-6 sm:space-y-6">
        {promoBanners.map((banner) => (
          <div
            key={banner.id}
            className="relative h-[420px] overflow-hidden rounded-card shadow-card sm:h-[480px] lg:h-[540px]"
          >
            <img
              src={banner.desktopImage}
              alt={banner.heading}
              className="absolute inset-0 h-full w-full object-cover object-center"
              loading="lazy"
            />
            {/* Strong black layer so the text stays prominent over any photo */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/10" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

            <div className="relative flex h-full max-w-2xl flex-col items-start justify-end gap-3 p-6 text-left sm:justify-center sm:gap-4 sm:p-10 lg:p-14">
              {banner.badge && (
                <span className="inline-block rounded-pill bg-white px-3.5 py-1.5 font-body text-[11px] font-bold uppercase tracking-wider text-charcoal sm:text-xs">
                  {banner.badge}
                </span>
              )}
              <h2 className="font-display text-4xl font-bold leading-[1.1] text-white drop-shadow-md sm:text-5xl lg:text-6xl">
                {banner.heading}
              </h2>
              <p className="font-body text-lg font-semibold leading-relaxed text-white/95 drop-shadow sm:text-xl lg:text-2xl">
                {banner.description}
              </p>
              <Link
                href={banner.ctaLink}
                className="mt-2 inline-flex min-h-12 items-center gap-2 rounded-pill bg-white px-7 py-3 font-body text-base font-bold text-charcoal shadow-hover transition-colors hover:bg-blush"
              >
                {banner.cta} <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
