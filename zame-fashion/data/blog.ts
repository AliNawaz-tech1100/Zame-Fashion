export type BlogBlock =
  | { type: "paragraph"; text: string }
  | { type: "list"; ordered: boolean; items: string[] }
  | { type: "subheading"; text: string };

export type BlogSection = { heading: string; blocks: BlogBlock[] };
export type BlogFaq = { question: string; answer: string };
export type BlogPost = {
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  excerpt: string;
  category: string;
  date: string;
  readingTime: number;
  productLink: { label: string; href: string };
  relatedSlugs: string[];
  sections: BlogSection[];
  faqs: BlogFaq[];
};

/**
 * Previous dummy-range articles were removed with the kids' relaunch
 * (Dec 2026); old URLs redirect via next.config.js. New kids'-product
 * SEO articles will be added here.
 */
export const blogPosts: BlogPost[] = [];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
