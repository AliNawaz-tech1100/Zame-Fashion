/** @type {import('next').NextConfig} */

// Old dummy-range URLs (removed Dec 2026) redirect to the closest real
// category/shop page so indexed links don't become soft-404s.
const dummyRedirects = [
  // Dummy products
  ["/product/mini-bow-clips", "/shop/?category=hair-bows"],
  ["/product/crochet-rose-keychain", "/shop/?category=keychains"],
  ["/product/heart-shaped-hair-clips", "/shop/?category=hair-clips"],
  ["/product/glitter-star-hair-clips", "/shop/?category=hair-clips"],
  ["/product/crochet-daisy-keychain", "/product/handmade-crochet-daisy-keychain/"],
  ["/product/pearl-embellished-headband", "/shop/?category=headbands"],
  ["/product/oversized-satin-bow", "/shop/?category=hair-bows"],
  // Dummy blog articles
  ["/blog/how-to-style-oversized-satin-bow", "/shop/?category=hair-bows"],
  ["/blog/best-hair-accessories-for-girls-in-pakistan", "/shop/"],
  ["/blog/crochet-keychain-gift-ideas", "/shop/?category=keychains"],
  ["/blog/pearl-headband-for-weddings-guide", "/shop/?category=headbands"],
  ["/blog/how-to-stop-hair-clips-from-slipping", "/shop/?category=hair-clips"],
  ["/blog/heart-shaped-hair-clips-styling", "/shop/?category=hair-clips"],
  ["/blog/hair-ties-vs-scrunchies", "/shop/"],
  ["/blog/imported-accessories-buying-guide-pakistan", "/shop/"],
  ["/blog/glitter-star-hair-clips-party-looks", "/shop/?category=hair-clips"],
  ["/blog/kids-hair-clips-safety-choosing-guide", "/shop/?category=hair-clips"],
];

const nextConfig = {
  images: {
    domains: ["cdn.sanity.io"],
  },
  trailingSlash: true,
  async redirects() {
    return dummyRedirects.map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
};

module.exports = nextConfig;
