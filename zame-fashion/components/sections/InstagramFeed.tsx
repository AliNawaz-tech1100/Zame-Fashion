"use client";

import { Instagram } from "lucide-react";

const instaPosts = [
  { image: "https://cdn.sanity.io/images/95981i5a/production/bdaaa812482c641f728e548e5b50c34dc60897cc-900x1200.jpg?w=800&q=80&fit=max", alt: "Rainbow cloud hair clips for girls" },
  { image: "https://cdn.sanity.io/images/95981i5a/production/17adc19495be944343765ef5273a5d407c493559-900x1200.jpg?w=800&q=80&fit=max", alt: "Polka dot bow hair clips for girls" },
  { image: "https://cdn.sanity.io/images/95981i5a/production/bf749330a4bbd1d014eea8ff8a4cae3c97dc5092-1200x900.jpg?w=800&q=80&fit=max", alt: "Handmade crochet flower bouquet keychain" },
  { image: "https://cdn.sanity.io/images/95981i5a/production/81b24aefdf928834adce6295007106ed486d12d1-1200x1200.jpg?w=800&q=80&fit=max", alt: "Reindeer antler winter cap for kids" },
  { image: "https://cdn.sanity.io/images/95981i5a/production/ab0dfe4f6922b5c5d956be88183f6334387a231e-1000x1200.jpg?rect=40,170,560,980&w=800&q=80&fit=max", alt: "Cute ribbed socks for kids" },
  { image: "https://cdn.sanity.io/images/95981i5a/production/7dddd109f74e4d1d0ab505dacb26db69381e2789-1200x960.jpg?w=800&q=80&fit=max", alt: "Pastel tulip bow hair clips for girls" },
];

export function InstagramFeed() {
  return (
    <section className="py-16 lg:py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 mb-4">
            <Instagram className="w-5 h-5 text-gold" />
            <span className="font-body text-sm text-gold font-medium">@zame_fashion</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-charcoal mb-3">
            Follow Us on Instagram
          </h2>
          <p className="font-body text-warm-gray max-w-md mx-auto">
            See our latest kids&apos; accessories, offers and new arrivals.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 lg:gap-4">
          {instaPosts.map((post, i) => (
            <a
              key={i}
              href="https://instagram.com/zame_fashion"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square rounded-image overflow-hidden bg-white"
            >
              <img
                src={post.image}
                alt={post.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </a>
          ))}
        </div>

        <div className="text-center mt-8">
          <a
            href="https://instagram.com/zame_fashion"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-white px-6 py-3 rounded-pill font-body text-sm font-medium hover:opacity-90 transition-opacity"
          >
            <Instagram className="w-4 h-4" /> Follow @zame_fashion
          </a>
        </div>
      </div>
    </section>
  );
}
