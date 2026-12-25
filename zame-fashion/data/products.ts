import type { BrandValue, Collection, PromoBannerData } from "@/types";

/**
 * Homepage content for the real ZAMÉ Fashion kids' range.
 * Products themselves live in Sanity — no dummy catalogue in code.
 */

// ─── SHOP-BY-CATEGORY TILES (real categories, link to shop filters) ──
export const collections: Collection[] = [
  { id: "cat1", name: "Hair Clips", slug: "cute-kids-hair-clips", image: "https://cdn.sanity.io/images/95981i5a/production/bdaaa812482c641f728e548e5b50c34dc60897cc-900x1200.jpg?w=800&q=80&fit=max", description: "Cute flower, fruit & rainbow clips for girls", productCount: 11 },
  { id: "cat2", name: "Hair Bows", slug: "hair-bows", image: "https://cdn.sanity.io/images/95981i5a/production/17adc19495be944343765ef5273a5d407c493559-900x1200.jpg?w=800&q=80&fit=max", description: "Polka dot, tulip & large tail bows", productCount: 3 },
  { id: "cat3", name: "Headbands", slug: "headbands", image: "https://cdn.sanity.io/images/95981i5a/production/63d7101ba6088a34d6939e71ca9ff62e017fa99e-1200x960.jpg?w=800&q=80&fit=max", description: "Organza flower headbands in pretty colours", productCount: 1 },
  { id: "cat4", name: "Keychains", slug: "keychains", image: "https://cdn.sanity.io/images/95981i5a/production/bf749330a4bbd1d014eea8ff8a4cae3c97dc5092-1200x900.jpg?w=800&q=80&fit=max", description: "Handmade crochet flower keychains", productCount: 2 },
  { id: "cat5", name: "Kids Socks", slug: "kids-socks", image: "https://cdn.sanity.io/images/95981i5a/production/ab0dfe4f6922b5c5d956be88183f6334387a231e-1000x1200.jpg?rect=40,170,560,980&w=800&q=80&fit=max", description: "Soft ribbed socks with cute designs", productCount: 2 },
  { id: "cat6", name: "Winter Caps", slug: "winter-caps", image: "https://cdn.sanity.io/images/95981i5a/production/81b24aefdf928834adce6295007106ed486d12d1-1200x1200.jpg?w=800&q=80&fit=max", description: "Cosy reindeer & duck caps for kids", productCount: 2 },
];

// ─── PROMO BANNERS (real offer images) ───────────────────────────────
export const promoBanners: PromoBannerData[] = [
  {
    id: "pb0-winter-sale",
    desktopImage: "https://cdn.sanity.io/images/95981i5a/production/e506b24c130f646a519e4d683d1a5c7156ad64f1-1200x1200.jpg?w=900&q=80&fit=max",
    mobileImage: "https://cdn.sanity.io/images/95981i5a/production/e506b24c130f646a519e4d683d1a5c7156ad64f1-1200x1200.jpg?w=900&q=80&fit=max",
    heading: "Winter Sale — Bundle Deals",
    description: "Cap + socks + hair accessory sets from Rs 1,799 · Save up to Rs 449, free delivery on Rs 2,000+.",
    cta: "Shop Winter Sale",
    ctaLink: "/shop/?category=winter-sale",
    badge: "❄ Winter Sale",
    align: "left",
    overlay: "dark",
  },
  {
    id: "pb1",
    desktopImage: "https://cdn.sanity.io/images/95981i5a/production/f8d9a79045f7393c1adcb82a989c6cf13a473ca5-960x1200.jpg?w=900&q=80&fit=max",
    mobileImage: "https://cdn.sanity.io/images/95981i5a/production/f8d9a79045f7393c1adcb82a989c6cf13a473ca5-960x1200.jpg?w=900&q=80&fit=max",
    heading: "Hair Clips & Bows",
    description: "From Rs 249 · Cute clips, bows & claw clips for every hairstyle.",
    cta: "Shop Hair Clips",
    ctaLink: "/shop/?category=cute-kids-hair-clips",
    badge: "Limited Time",
    align: "left",
    overlay: "dark",
  },
  {
    id: "pb2",
    desktopImage: "https://cdn.sanity.io/images/95981i5a/production/e506b24c130f646a519e4d683d1a5c7156ad64f1-1200x1200.jpg?w=900&q=80&fit=max",
    mobileImage: "https://cdn.sanity.io/images/95981i5a/production/e506b24c130f646a519e4d683d1a5c7156ad64f1-1200x1200.jpg?w=900&q=80&fit=max",
    heading: "Winter Caps for Kids",
    description: "From Rs 1,199 · Reindeer & duck caps in cute colours.",
    cta: "Shop Winter Caps",
    ctaLink: "/shop/?category=winter-caps",
    badge: "Winter Collection",
    align: "right",
    overlay: "dark",
  },
  {
    id: "pb3",
    desktopImage: "https://cdn.sanity.io/images/95981i5a/production/ab0dfe4f6922b5c5d956be88183f6334387a231e-1000x1200.jpg?rect=40,170,560,980&w=800&q=80&fit=max",
    mobileImage: "https://cdn.sanity.io/images/95981i5a/production/ab0dfe4f6922b5c5d956be88183f6334387a231e-1000x1200.jpg?rect=40,170,560,980&w=800&q=80&fit=max",
    heading: "Cosy Kids Socks",
    description: "Rs 699 per pair · Bow, bunny & flower designs, ages 1–3 years.",
    cta: "Shop Kids Socks",
    ctaLink: "/shop/?category=kids-socks",
    badge: "Rs 699 / Pair",
    align: "center",
    overlay: "dark",
  },
];

// ─── BRAND VALUES ────────────────────────────────────────────────────
export const brandValues: BrandValue[] = [
  { id: "bv1", title: "Premium Quality", description: "Every piece is carefully checked before dispatch, so your little one's accessories arrive just as pictured.", icon: "gem" },
  { id: "bv2", title: "Made for Kids", description: "Cute, colourful designs chosen for little girls — hair clips, bows, headbands, socks and winter caps.", icon: "palette" },
  { id: "bv3", title: "Nationwide Delivery", description: "Delivery across Pakistan for Rs 250 — free on orders of Rs 2,000 or more.", icon: "truck" },
  { id: "bv4", title: "Easy Exchanges", description: "Not quite right? We offer a hassle-free 7-day return and exchange policy on all unused items.", icon: "refresh-cw" },
  { id: "bv5", title: "Cash on Delivery", description: "Shop with confidence — pay in cash only when your order arrives at your door. Nationwide COD delivery.", icon: "shield-check" },
  { id: "bv6", title: "Customer First", description: "Your satisfaction is our priority. Our team is always here to help with any questions or concerns.", icon: "heart" },
];

// ─── HOMEPAGE CONTENT ────────────────────────────────────────────────
export const homepageContent = {
  announcement: {
    messages: [
      "❄ Winter Sale — bundle deals from Rs 1,799, save up to Rs 449",
      "🎀 Opening Discount — up to 50% off kids' favourites",
      "🚚 Delivery Rs 250 · Free on orders of Rs 2,000 or more",
      "💰 Cash on Delivery available nationwide",
    ],
    intervalMs: 5000,
  },
  brandStory: {
    headline: "About ZAMÉ Fashion",
    quote: "Cute little things, made to make her smile.",
    paragraphs: [
      "ZAMÉ Fashion is a kids' accessories store from Lahore, created for parents who love dressing their little girls in cute, colourful pieces. Our range includes hair clips, bows, headbands, handmade crochet keychains, cosy socks and winter caps.",
      "Every product is selected for its design and quality, and photographed in its real colours so you know exactly what will arrive. Choose her favourite colour on each product page and order in minutes.",
      "We deliver across Pakistan with Cash on Delivery — delivery is Rs 250, and free on orders of Rs 2,000 or more.",
    ],
    cta: "Discover Our Story",
    ctaLink: "/about/",
    image: "https://cdn.sanity.io/images/95981i5a/production/bf749330a4bbd1d014eea8ff8a4cae3c97dc5092-1200x900.jpg?w=800&q=80&fit=max",
  },
};
