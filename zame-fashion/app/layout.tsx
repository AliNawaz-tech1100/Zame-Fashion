import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { siteConfig } from "@/lib/seo";

const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://zamefashion.com/#organization",
      name: siteConfig.name,
      url: siteConfig.url,
      logo: "https://zamefashion.com/Logo.png",
      description: siteConfig.description,
      email: "mian929929@gmail.com",
      foundingDate: "2024",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Lahore",
        addressCountry: "PK",
      },
      sameAs: ["https://instagram.com/zame_fashion"],
      contactPoint: {
        "@type": "ContactPoint",
        email: "mian929929@gmail.com",
        contactType: "customer service",
        areaServed: "PK",
        availableLanguage: ["en", "ur"],
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://zamefashion.com/#website",
      url: siteConfig.url,
      name: siteConfig.name,
      publisher: { "@id": "https://zamefashion.com/#organization" },
    },
  ],
};

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://zamefashion.com"),
  verification: {
    google: "y-o4gHDhNYgaknZ9PDYs1HpSfEHbyIoNvgw-_8oyCiI",
  },
  title: {
    default: "Kids Hair Accessories, Socks & Winter Caps | ZAMÉ Pakistan",
    template: "%s | ZAMÉ Fashion",
  },
  description:
    "Shop cute kids hair clips, bows, headbands, crochet keychains, socks and winter caps online in Pakistan. COD available, delivery Rs 250, free on orders of Rs 2,000 or more.",
  keywords: ["kids hair clips pakistan", "hair bows for girls", "kids socks", "winter caps for kids", "crochet keychain", "ZAMÉ Fashion"],
  icons: {
    icon: "/Logo.png",
    shortcut: "/Logo.png",
    apple: "/Logo.png",
  },
  openGraph: {
    title: "Kids Hair Accessories, Socks & Winter Caps | ZAMÉ Pakistan",
    description: "Shop cute kids hair clips, bows, headbands, crochet keychains, socks and winter caps online in Pakistan. COD available.",
    type: "website",
    locale: "en_PK",
    siteName: "ZAMÉ Fashion",
    images: [
      {
        url: "https://zamefashion.com/Logo.png?v=2",
        width: 1254,
        height: 1254,
        alt: "ZAMÉ Fashion logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kids Hair Accessories, Socks & Winter Caps | ZAMÉ Pakistan",
    description: "Shop cute kids hair clips, bows, headbands, crochet keychains, socks and winter caps online in Pakistan. COD available.",
    images: [
      {
        url: "https://zamefashion.com/Logo.png?v=2",
        width: 1254,
        height: 1254,
        alt: "ZAMÉ Fashion logo",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="font-body bg-cream text-charcoal antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <AnnouncementBar />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
