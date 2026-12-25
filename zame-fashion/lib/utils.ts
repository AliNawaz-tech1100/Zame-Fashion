import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    minimumFractionDigits: 0,
  }).format(price);
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const CATEGORY_LABELS: Record<string, string> = {
  "cute-kids-hair-clips": "Hair Clips",
  "hair-clips": "Hair Clips",
  "hair-bows": "Hair Bows",
  headbands: "Headbands",
  keychains: "Keychains",
  "kids-socks": "Kids Socks",
  "winter-caps": "Winter Caps",
  "winter-sale": "Winter Sale",
};

/** Clean display name for a category slug (never the SEO title). */
export function categoryLabel(slug: string): string {
  return (
    CATEGORY_LABELS[slug] ||
    slug.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())
  );
}
