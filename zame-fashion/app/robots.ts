import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/checkout", "/account", "/admin", "/api", "/cart", "/order-confirmation"],
    },
    sitemap: "https://zamefashion.com/sitemap.xml",
  };
}
