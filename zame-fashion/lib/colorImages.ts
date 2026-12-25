// Explicit colour-name -> gallery image index per product slug.
// Determined by viewing each product's gallery images in upload order
// (01.jpg = index 0, ..., offer.jpg = last). Colours with no individual
// image map to index 0 (group/main image), never the offer image.
export const colorImageIndex: Record<string, Record<string, number>> = {
  "handmade-crochet-flower-bouquet-keychain": {
    "White Daisy": 1,
    "Pink Tulip": 3,
    "Red Rose": 2,
    "Purple Tulip": 4,
  },
  "lollipop-swirl-hair-clips-pair": {
    "Pink & Green": 0,
    "Peach & Pink": 1,
  },
  "polka-dot-bow-hair-clips-pair": {
    Yellow: 0,
    White: 1,
  },
  "organza-flower-headband": {
    Black: 3,
    Maroon: 2,
    Lilac: 4,
    Pink: 1,
    Cream: 5,
    Taupe: 0, // no individual image; group shot only
  },
  "large-sheer-dotted-tail-bow": {
    "Classic Black": 2,
    "Pure Ivory": 7,
    "Soft Blue": 4,
    "Bold Red": 5,
    "Pretty Pink": 1,
    "Graceful Grey": 6,
  },
  "pastel-tulip-sheer-bow-clips-pair": {
    // Only group image + offer poster exist.
    "Cream Yellow": 0,
    Peach: 0,
    Pink: 0,
    Blue: 0,
    Lilac: 0,
  },
  "puffy-heart-snap-hair-clips-pack-of-3": {
    Gold: 2,
    Silver: 6,
    Black: 5,
    "Mixed Pack": 0,
  },
  "plumeria-flower-claw-clip": {
    "Pink Yellow": 1,
    "Red Orange": 1,
    Yellow: 2,
    "Purple Pink": 2,
    "Blue Yellow": 3,
  },
  "kids-ankle-socks-with-cute-motifs": {
    // Single group poster only.
    Cream: 0,
    Tan: 0,
    Beige: 0,
    Blue: 0,
    "Pale Yellow": 0,
  },
  "cute-kids-ribbed-socks-1-3-years": {
    "Olive Bow": 3,
    "Beige Bunny": 1,
    "Teal Flower": 4,
    "Dusty Rose Smiley": 5,
    "Mustard Daisy": 6,
    "Pink Bunny": 2,
  },
  "reindeer-antler-winter-cap-for-kids": {
    Black: 3,
    Beige: 4,
    Cream: 1,
    "Sky Blue": 5,
    Red: 6,
    Pink: 2,
  },
  "duck-face-winter-cap-for-kids": {
    "Sky Blue": 1,
    Yellow: 3,
    Pink: 2,
    "Mint Green": 4,
    Beige: 5,
    Lilac: 6,
  },
};

export function galleryIndexForColor(
  slug: string,
  colorName: string,
  imageCount: number
): number {
  const idx = colorImageIndex[slug]?.[colorName];
  if (idx === undefined) return 0;
  return Math.max(0, Math.min(idx, imageCount - 1));
}
