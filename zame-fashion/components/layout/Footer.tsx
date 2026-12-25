import Image from "next/image";
import Link from "next/link";
import { Instagram, Mail, Phone, MapPin, CreditCard, Truck, Shield, RotateCcw } from "lucide-react";

const footerLinks = {
  shop: [
    { href: "/shop/", label: "All Products" },
    { href: "/shop/?new=true", label: "New Arrivals" },
    { href: "/shop/?bestseller=true", label: "Best Sellers" },
    { href: "/shop/?category=cute-kids-hair-clips", label: "Hair Clips" },
    { href: "/shop/?category=hair-bows", label: "Hair Bows" },
    { href: "/shop/?category=headbands", label: "Headbands" },
    { href: "/shop/?category=keychains", label: "Keychains" },
    { href: "/shop/?category=kids-socks", label: "Kids Socks" },
    { href: "/shop/?category=winter-caps", label: "Winter Caps" },
    { href: "/shop/?sale=true", label: "Sale" },
  ],
  help: [
    { href: "/shipping-returns/", label: "Shipping & Delivery" },
    { href: "/shipping-returns/", label: "Returns & Exchanges" },
    { href: "/blog/", label: "FAQs & Guides" },
    { href: "/contact/", label: "Contact Us" },
  ],
  company: [
    { href: "/about/", label: "About Zame Fashion" },
    { href: "/about/", label: "Our Story" },
    { href: "/blog/", label: "Blog" },
    { href: "/affiliate-disclosure/", label: "Affiliate Disclosure" },
  ],
  account: [
    { href: "/account/", label: "My Account" },
    { href: "/account/?tab=orders", label: "My Orders" },
    { href: "/account/?tab=wishlist", label: "My Wishlist" },
    { href: "/cart/", label: "Shopping Cart" },
  ],
};

const socialLinks = [
  { label: "Instagram", href: "https://instagram.com/zame_fashion" },
];

export function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      {/* Trust Bar */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <div className="grid grid-cols-1 min-[420px]:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {[
              { icon: Truck, title: "Delivery Rs 250", desc: "Free on orders of PKR 2,000 or more" },
              { icon: CreditCard, title: "Cash on Delivery", desc: "Pay safely when your order arrives" },
              { icon: RotateCcw, title: "Easy Returns", desc: "7-day hassle-free policy" },
              { icon: Shield, title: "Quality Guaranteed", desc: "Checked before dispatch" },
            ].map((item) => (
              <div key={item.title} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                  <item.icon className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="font-body text-sm font-medium text-white">{item.title}</p>
                  <p className="font-body text-xs text-white/50">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-8">
          {/* Brand */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-gold/50 bg-[#f7e8dd] shadow-sm ring-1 ring-gold/20">
                <Image src="/Logo.png" alt="ZAMÉ Fashion logo" fill className="object-cover scale-[1.5] -translate-x-[2%] -translate-y-[17%]" />
              </div>
              <span className="font-display text-2xl font-semibold tracking-tight">
                ZAM<span className="text-gold">É</span>
              </span>
            </Link>
            <p className="font-body text-sm text-gray-400 leading-relaxed mb-6 max-w-xs">
              Cute hair accessories, socks & winter caps for kids — hair clips, bows, headbands and crochet keychains, delivered across Pakistan with Cash on Delivery.
            </p>
            <div className="flex items-center gap-3 mb-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-xs text-gray-400 hover:text-gold transition-colors"
                >
                  {social.label}
                </a>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <a href="https://instagram.com/zame_fashion" target="_blank" rel="noopener noreferrer" className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold transition-colors" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="mailto:alinawazahad@gmail.com" className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold transition-colors" aria-label="Email">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="font-display text-base font-semibold mb-4">Shop</h3>
            <ul className="space-y-2.5">
              {footerLinks.shop.map((link) => (
                <li key={link.href + link.label}>
                  <Link href={link.href} className="inline-flex min-h-9 items-center font-body text-sm text-gray-400 hover:text-gold transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="font-display text-base font-semibold mb-4">Customer Care</h3>
            <ul className="space-y-2.5">
              {footerLinks.help.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="inline-flex min-h-9 items-center font-body text-sm text-gray-400 hover:text-gold transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="font-display text-base font-semibold mb-4">About</h3>
            <ul className="space-y-2.5">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="inline-flex min-h-9 items-center font-body text-sm text-gray-400 hover:text-gold transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Account */}
          <div>
            <h3 className="font-display text-base font-semibold mb-4">Account</h3>
            <ul className="space-y-2.5">
              {footerLinks.account.map((link) => (
                <li key={link.href + link.label}>
                  <Link href={link.href} className="inline-flex min-h-9 items-center font-body text-sm text-gray-400 hover:text-gold transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-gray-500">
            © {new Date().getFullYear()} ZAMÉ Fashion. All rights reserved. Lahore, Pakistan.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <Link href="/privacy-policy/" className="font-body text-xs text-gray-500 hover:text-gold transition-colors">Privacy Policy</Link>
            <Link href="/terms/" className="font-body text-xs text-gray-500 hover:text-gold transition-colors">Terms & Conditions</Link>
            <Link href="/privacy-policy/" className="font-body text-xs text-gray-500 hover:text-gold transition-colors">Cookie Policy</Link>
            <Link href="/affiliate-disclosure/" className="font-body text-xs text-gray-500 hover:text-gold transition-colors">Affiliate Disclosure</Link>
            <Link href="/disclaimer/" className="font-body text-xs text-gray-500 hover:text-gold transition-colors">Disclaimer</Link>
            <Link href="/blog/" className="font-body text-xs text-gray-500 hover:text-gold transition-colors">Blog</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
