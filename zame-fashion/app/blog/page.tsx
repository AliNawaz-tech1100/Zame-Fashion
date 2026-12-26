import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { blogPosts } from "@/data/blog";

export const metadata: Metadata = {
  title: "Kids Hair Accessory Guides & Gift Ideas",
  description:
    "Guides and gift ideas for kids hair clips, bows, headbands, socks and winter caps in Pakistan — from ZAMÉ Fashion. COD available, delivery Rs 250, free on orders of Rs 2,000 or more.",
  alternates: { canonical: "/blog/" },
};

const postImages: Record<string, { src: string; alt: string }> = {
  "best-kids-hair-clips-pakistan": {
    src: "https://cdn.sanity.io/images/95981i5a/production/bdaaa812482c641f728e548e5b50c34dc60897cc-900x1200.jpg?w=800&q=80&fit=max",
    alt: "Cute kids hair clips for girls in Pakistan",
  },
  "winter-caps-for-kids-pakistan": {
    src: "https://cdn.sanity.io/images/95981i5a/production/e506b24c130f646a519e4d683d1a5c7156ad64f1-1200x1200.jpg?w=800&q=80&fit=max",
    alt: "Cosy winter caps for kids in Pakistan",
  },
  "kids-socks-buying-guide-1-3-years": {
    src: "https://cdn.sanity.io/images/95981i5a/production/ab0dfe4f6922b5c5d956be88183f6334387a231e-1000x1200.jpg?rect=40,170,560,980&w=800&q=80&fit=max",
    alt: "Soft ribbed kids socks for ages 1 to 3 years",
  },
  "cute-hairstyles-little-girls-bows-clips": {
    src: "https://cdn.sanity.io/images/95981i5a/production/17adc19495be944343765ef5273a5d407c493559-900x1200.jpg?w=800&q=80&fit=max",
    alt: "Cute hairstyles for little girls with bows and clips",
  },
  "winter-bundle-deals-kids-cap-socks-clips": {
    src: "https://cdn.sanity.io/images/95981i5a/production/81b24aefdf928834adce6295007106ed486d12d1-1200x1200.jpg?w=800&q=80&fit=max",
    alt: "Winter bundle deals for kids with cap, socks and clips",
  },
};

function formatDate(date: string) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function BlogPage() {
  const posts = [...blogPosts].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="min-h-screen bg-cream">
      <div className="bg-charcoal py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <span className="font-body text-xs font-semibold uppercase tracking-widest text-gold">
            Guides &amp; gift ideas
          </span>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4 mb-4">
            The ZAMÉ Journal
          </h1>
          <p className="font-body text-white/60 max-w-2xl mx-auto">
            Cute guides for little girls&apos; hair accessories, socks and winter caps —
            with honest prices and Cash on Delivery across Pakistan.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => {
            const image = postImages[post.slug];
            return (
              <article
                key={post.slug}
                className="bg-white rounded-card shadow-card overflow-hidden flex flex-col hover:shadow-lg transition-shadow"
              >
                {image && (
                  <Link href={`/blog/${post.slug}/`} className="block overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      className="w-full aspect-[4/3] object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </Link>
                )}
                <div className="p-6 flex flex-col flex-1">
                  <span className="font-body text-xs font-semibold uppercase tracking-wide text-gold">
                    {post.category}
                  </span>
                  <h2 className="font-display text-xl font-semibold text-charcoal mt-2 mb-3 leading-snug">
                    <Link href={`/blog/${post.slug}/`} className="hover:text-gold transition-colors">
                      {post.title}
                    </Link>
                  </h2>
                  <p className="font-body text-sm leading-relaxed text-warm-gray mb-5 flex-1">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center gap-4 font-body text-xs text-warm-gray mb-5">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-4 h-4" /> {formatDate(post.date)}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-4 h-4" /> {post.readingTime} min read
                    </span>
                  </div>
                  <Link
                    href={`/blog/${post.slug}/`}
                    className="inline-flex items-center gap-2 font-body text-sm font-semibold text-charcoal hover:text-gold transition-colors min-h-[44px]"
                  >
                    Read more <ArrowRight className="w-4 h-4 text-gold" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        <div className="bg-charcoal rounded-card p-6 sm:p-8 mt-12 text-center">
          <h2 className="font-display text-2xl font-semibold text-white mb-3">
            Shop cute kids&apos; accessories
          </h2>
          <p className="font-body text-sm text-white/60 mb-5">
            Cash on Delivery available · delivery Rs 250 · free on orders of Rs 2,000 or more
          </p>
          <Link
            href="/shop/"
            className="inline-flex items-center gap-2 bg-gold text-white px-6 py-3 rounded-pill font-body text-sm font-semibold hover:opacity-90 transition-opacity min-h-[44px]"
          >
            Shop the collection <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
