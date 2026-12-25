import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Kids Hair Accessory Guides & Gift Ideas",
  description:
    "Guides and gift ideas for kids hair clips, bows, headbands, socks and winter caps in Pakistan — from ZAMÉ Fashion. COD available, delivery Rs 250, free on orders of Rs 2,000 or more.",
  alternates: { canonical: "/blog/" },
};

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-cream">
      <div className="bg-charcoal py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            The ZAMÉ Journal
          </h1>
          <p className="font-body text-white/60 max-w-2xl mx-auto">
            Cute guides for little girls&apos; hair accessories, socks and winter caps.
          </p>
        </div>
      </div>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 text-center">
        <h2 className="font-display text-2xl font-semibold text-charcoal mb-3">New guides coming soon</h2>
        <p className="font-body text-warm-gray mb-8">
          We are preparing fresh styling guides and gift ideas for our kids&apos; range.
          Meanwhile, shop the collection — Cash on Delivery available, delivery Rs 250,
          free on orders of Rs 2,000 or more.
        </p>
        <Link
          href="/shop/"
          className="inline-flex items-center gap-2 bg-gold text-white px-6 py-3 rounded-pill font-body text-sm font-medium hover:opacity-90 transition-opacity"
        >
          Shop Kids&apos; Accessories <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
