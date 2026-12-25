"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, ShoppingBag, Menu, X, ChevronDown } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { cn } from "@/lib/utils";

const categories = [
  { href: "/shop/?category=cute-kids-hair-clips", label: "Hair Clips" },
  { href: "/shop/?category=hair-bows", label: "Hair Bows" },
  { href: "/shop/?category=headbands", label: "Headbands" },
  { href: "/shop/?category=keychains", label: "Keychains" },
  { href: "/shop/?category=kids-socks", label: "Kids Socks" },
  { href: "/shop/?category=winter-caps", label: "Winter Caps" },
];

const navLinkClass =
  "inline-flex min-h-11 items-center font-body text-sm text-warm-gray hover:text-charcoal transition-colors relative group";
const underline =
  "pointer-events-none absolute bottom-1.5 left-0 w-0 h-0.5 bg-gold transition-all duration-300 group-hover:w-full";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();
  const cartCount = useCart((s) => s.getTotalItems());
  const catRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!catOpen) return;
    const onClick = (e: MouseEvent) => {
      if (catRef.current && !catRef.current.contains(e.target as Node)) setCatOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCatOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [catOpen]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchQuery.trim();
    if (!query) return;
    router.push(`/shop/?q=${encodeURIComponent(query)}`);
    setSearchOpen(false);
    setMobileOpen(false);
  };

  const iconBtn =
    "relative flex h-11 w-11 items-center justify-center rounded-full hover:bg-blush transition-colors";

  return (
    <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur-md border-b border-champagne/50">
      <div className="max-w-7xl mx-auto px-3 sm:px-6">
        <div className="flex items-center justify-between gap-2 h-16 lg:h-20">
          <button
            className="lg:hidden flex h-11 w-11 items-center justify-center -ml-2 shrink-0"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6 text-charcoal" /> : <Menu className="w-6 h-6 text-charcoal" />}
          </button>

          <Link href="/" className="flex items-center gap-2 min-w-0" aria-label="ZAMÉ Fashion home">
            <div className="relative h-11 w-11 lg:h-12 lg:w-12 shrink-0 overflow-hidden rounded-full border border-gold/50 bg-[#f7e8dd] shadow-sm ring-1 ring-gold/20">
              <Image src="/Logo.png" alt="ZAMÉ Fashion logo" fill className="object-cover scale-[1.5] -translate-x-[2%] -translate-y-[17%]" priority />
            </div>
            <span className="font-display text-xl sm:text-2xl font-semibold text-charcoal tracking-tight whitespace-nowrap">
              ZAM<span className="text-gold">É</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-7" aria-label="Main">
            <Link href="/" className={navLinkClass}>Home<span className={underline} /></Link>
            <Link href="/shop/" className={navLinkClass}>Shop<span className={underline} /></Link>
            <Link href="/shop/?category=winter-sale" className="inline-flex min-h-11 items-center gap-1.5 font-body text-sm font-bold text-rosewood hover:text-charcoal transition-colors relative group">
              <span aria-hidden="true">❄</span>Winter Sale
              <span className="rounded-pill bg-rosewood px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">Save</span>
              <span className={underline} />
            </Link>
            <div ref={catRef} className="relative z-50">
              <button
                type="button"
                className={cn(navLinkClass, "gap-1")}
                aria-haspopup="true"
                aria-expanded={catOpen}
                onClick={() => setCatOpen((v) => !v)}
              >
                Categories
                <ChevronDown className={cn("w-4 h-4 transition-transform", catOpen && "rotate-180")} />
                <span className={underline} />
              </button>
              <div
                className={cn(
                  "absolute left-1/2 -translate-x-1/2 top-full z-50 pt-1 transition-all duration-200",
                  catOpen ? "visible opacity-100 translate-y-0 pointer-events-auto" : "invisible opacity-0 translate-y-1 pointer-events-none"
                )}
              >
                <div className="w-56 rounded-card border border-champagne/60 bg-white shadow-hover p-2">
                  {categories.map((cat) => (
                    <Link
                      key={cat.href}
                      href={cat.href}
                      onClick={() => setCatOpen(false)}
                      className="flex min-h-11 items-center rounded-lg px-3 font-body text-sm text-warm-gray hover:text-charcoal hover:bg-blush transition-colors"
                    >
                      {cat.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            <Link href="/about/" className={navLinkClass}>About<span className={underline} /></Link>
            <Link href="/contact/" className={navLinkClass}>Contact<span className={underline} /></Link>
          </nav>

          <div className="flex items-center shrink-0 -mr-2 sm:mr-0">
            <button onClick={() => setSearchOpen(!searchOpen)} className={iconBtn} aria-label="Search" aria-expanded={searchOpen}>
              <Search className="w-5 h-5 text-charcoal" />
            </button>
            <Link href="/cart/" className={iconBtn} aria-label="Cart">
              <ShoppingBag className="w-5 h-5 text-charcoal" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-gold text-white text-[10px] font-bold rounded-full flex items-center justify-center">{cartCount}</span>
              )}
            </Link>
          </div>
        </div>

        <div className={cn("overflow-hidden transition-all duration-300", searchOpen ? "max-h-20 pb-3" : "max-h-0")}>
          <form onSubmit={handleSearchSubmit} className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-warm-gray" />
            <input
              type="text"
              placeholder="Search hair clips, bows, caps..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full min-h-11 pl-10 pr-4 py-2.5 bg-white border border-champagne rounded-input font-body text-base sm:text-sm focus:outline-none focus:border-gold transition-colors"
            />
          </form>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={cn(
          "lg:hidden overflow-y-auto transition-all duration-300 border-t border-champagne/50 bg-cream",
          mobileOpen ? "max-h-[calc(100dvh-4rem)]" : "max-h-0 border-t-0"
        )}
      >
        <nav className="px-4 py-3" aria-label="Mobile">
          <Link
            href="/shop/?category=winter-sale"
            onClick={() => setMobileOpen(false)}
            className="mb-1 flex min-h-11 items-center gap-2 rounded-lg bg-rosewood/10 px-3 font-body text-base font-bold text-rosewood transition-colors hover:bg-rosewood/20"
          >
            <span aria-hidden="true">❄</span> Winter Sale — Bundle Deals
            <span className="rounded-pill bg-rosewood px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">Save</span>
          </Link>
          {[
            { href: "/", label: "Home" },
            { href: "/shop/", label: "Shop All" },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="flex min-h-11 items-center px-3 font-body text-base font-medium text-charcoal hover:bg-blush rounded-lg transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <p className="px-3 pt-4 pb-1 font-body text-xs font-semibold uppercase tracking-wider text-warm-gray">
            Categories
          </p>
          <div className="grid grid-cols-2 gap-1">
            {categories.map((cat) => (
              <Link
                key={cat.href}
                href={cat.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-11 items-center px-3 font-body text-sm text-warm-gray hover:text-charcoal hover:bg-blush rounded-lg transition-colors"
              >
                {cat.label}
              </Link>
            ))}
          </div>
          <div className="mt-3 border-t border-champagne/50 pt-2">
            {[
              { href: "/about/", label: "About" },
              { href: "/contact/", label: "Contact" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-11 items-center px-3 font-body text-base font-medium text-charcoal hover:bg-blush rounded-lg transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}
