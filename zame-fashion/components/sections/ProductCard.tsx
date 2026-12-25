"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { Product } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { useCart } from "@/hooks/useCart";
import { formatPrice } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  const addItem = useCart((s) => s.addItem);
  const hasSale = product.salePrice && product.salePrice < product.price;
  const discount = hasSale
    ? Math.round(((product.price - product.salePrice!) / product.price) * 100)
    : 0;

  return (
    <div className={cn("group", className)}>
      <div className="relative bg-white rounded-card overflow-hidden shadow-card group-hover:shadow-hover transition-shadow duration-300">
        {/* Image */}
        <Link href={`/product/${product.slug}/`} className="block relative aspect-square overflow-hidden bg-cream">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {hasSale && <Badge variant="sale">-{discount}%</Badge>}
            {product.newArrival && !hasSale && <Badge variant="new">New</Badge>}
            {product.bestSeller && <Badge variant="bestseller">Best Seller</Badge>}
          </div>
          {/* Quick add */}
          <div className="absolute bottom-0 left-0 right-0 p-2 sm:p-3 lg:translate-y-full lg:group-hover:translate-y-0 transition-transform duration-300">
            <button
              onClick={(e) => {
                e.preventDefault();
                addItem(product);
              }}
              className="w-full bg-charcoal/95 text-white min-h-11 py-2.5 rounded-input font-body text-sm font-medium flex items-center justify-center gap-2 hover:bg-charcoal/90 transition-colors"
            >
              <ShoppingBag className="w-4 h-4" /> Quick Add
            </button>
          </div>
        </Link>

        {/* Info */}
        <div className="p-3 sm:p-4">
          <Link href={`/product/${product.slug}/`}>
            <h3 className="font-body text-sm font-medium text-charcoal mb-1 line-clamp-1 group-hover:text-gold transition-colors">
              {product.name}
            </h3>
          </Link>
          <div className="flex items-center gap-2 flex-wrap">
            {hasSale ? (
              <>
                <span className="font-body text-sm font-semibold text-charcoal">
                  {formatPrice(product.salePrice!)}
                </span>
                <span className="font-body text-xs text-warm-gray line-through">
                  {formatPrice(product.price)}
                </span>
              </>
            ) : (
              <span className="font-body text-sm font-semibold text-charcoal">
                {formatPrice(product.price)}
              </span>
            )}
          </div>
          {/* Color dots */}
          {product.colors && product.colors.length > 0 && (
            <div className="flex items-center gap-1.5 mt-2">
              {product.colors.slice(0, 4).map((color) => (
                <span
                  key={color.name}
                  className="w-4 h-4 rounded-full border border-champagne/60"
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                />
              ))}
              {product.colors.length > 4 && (
                <span className="text-[10px] text-warm-gray font-body">+{product.colors.length - 4}</span>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
