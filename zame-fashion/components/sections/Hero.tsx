"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section className="relative bg-cream overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blush/40 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-soft-lavender/30 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center lg:min-h-[700px] py-8 sm:py-12 lg:py-0">
          {/* Content */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 bg-blush/60 px-3 sm:px-4 py-2 rounded-pill mb-4 sm:mb-6">
              <Sparkles className="w-4 h-4 text-gold" />
              <span className="font-body text-sm text-charcoal font-medium">Opening Discount — Limited Time</span>
            </div>
            <h1 className="font-display text-[2rem] leading-[1.15] sm:text-5xl lg:text-6xl font-bold text-charcoal leading-tight mb-6">
              Cute Hair Accessories, Socks & Winter Caps{" "}
              <span className="text-gold-dark">for Kids</span>
            </h1>
            <p className="font-body text-base sm:text-lg text-warm-gray leading-relaxed mb-6 sm:mb-8 max-w-lg mx-auto lg:mx-0">
              Adorable hair clips, bows, headbands, crochet keychains, cosy socks and winter caps
              for little girls — delivered across Pakistan with Cash on Delivery.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 justify-center lg:justify-start">
              <Link href="/shop/" className="w-full sm:w-auto">
                <Button size="lg" className="w-full sm:w-auto">
                  Shop Now <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="/shop/?new=true" className="w-full sm:w-auto">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto border-2 border-charcoal/70 text-charcoal hover:bg-charcoal hover:text-white">
                  New Arrivals
                </Button>
              </Link>
            </div>
            <p className="mt-4 font-body text-sm font-semibold text-charcoal">
              Prices from Rs 249 · Cash on Delivery available
            </p>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2 relative">
            <div className="relative aspect-square max-w-sm sm:max-w-md mx-auto lg:max-w-none">
              <div className="absolute inset-4 bg-blush/30 rounded-card rotate-3" />
              <div className="absolute inset-4 bg-soft-lavender/20 rounded-card -rotate-2" />
              <div className="relative rounded-card overflow-hidden shadow-hover bg-white grid grid-cols-2 gap-1.5 p-1.5">
                <img src="https://cdn.sanity.io/images/95981i5a/production/17adc19495be944343765ef5273a5d407c493559-900x1200.jpg?w=700&q=80&fit=max" alt="Polka dot bow hair clips for girls" className="w-full aspect-square object-cover rounded-card" />
                <img src="https://cdn.sanity.io/images/95981i5a/production/81b24aefdf928834adce6295007106ed486d12d1-1200x1200.jpg?w=700&q=80&fit=max" alt="Reindeer antler winter cap for kids" className="w-full aspect-square object-cover rounded-card" />
                <img src="https://cdn.sanity.io/images/95981i5a/production/bf749330a4bbd1d014eea8ff8a4cae3c97dc5092-1200x900.jpg?w=700&q=80&fit=max" alt="Handmade crochet flower bouquet keychains" className="w-full aspect-square object-cover rounded-card" />
                <img src="https://cdn.sanity.io/images/95981i5a/production/ab0dfe4f6922b5c5d956be88183f6334387a231e-1000x1200.jpg?rect=40,170,560,980&w=700&q=80&fit=max" alt="Cute ribbed socks for kids" className="w-full aspect-square object-cover rounded-card" />
              </div>
              {/* Floating badge */}
              <div className="absolute bottom-2 left-2 sm:-bottom-4 sm:-left-4 bg-white rounded-card shadow-hover px-3 py-2 sm:px-5 sm:py-3 max-w-[calc(100%-1rem)] flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-soft-pink/30 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="font-body text-xs text-warm-gray">COD Available · Delivery Rs 250</p>
                  <p className="font-display text-sm font-semibold text-charcoal">Free on Rs 2,000+</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
