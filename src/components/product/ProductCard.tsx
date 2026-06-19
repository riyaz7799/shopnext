// ============================================================
// SHOPNEXT — ProductCard — Apple-Level UI
// ============================================================

"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ShoppingBag, Heart, Star } from "lucide-react";
import { cn, formatCurrency } from "@/lib/utils";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import { Product } from "@/types";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

const CATEGORY_LABELS: Record<string, string> = {
  electronics: "Electronics",
  jewelery: "Jewellery",
  "men's clothing": "Men's",
  "women's clothing": "Women's",
};

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const { addItem, isInCart } = useCart();
  const { toggleItem, isInWishlist } = useWishlist();
  const inCart = isInCart(product.id);
  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleItem(product);
  };

  return (
    <article
      className="group relative bg-white rounded-3xl overflow-hidden transition-all duration-500 hover:shadow-apple-lg hover:-translate-y-1"
      style={{ border: "0.5px solid rgba(0,0,0,0.06)" }}
      aria-label={product.title}
    >
      {/* Image */}
      <Link href={`/products/${product.id}`} className="block relative aspect-square bg-neutral-50 overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500" aria-label={`View ${product.title}`}>
        {!imageLoaded && (
          <div className="absolute inset-0 skeleton animate-shimmer" aria-hidden="true" />
        )}
        <Image
          src={imageError ? "/placeholder.png" : product.image}
          alt={product.title}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className={cn("object-contain p-8 transition-all duration-700 group-hover:scale-105", imageLoaded ? "opacity-100" : "opacity-0")}
          priority={priority}
          onLoad={() => setImageLoaded(true)}
          onError={() => { setImageError(true); setImageLoaded(true); }}
        />

        {/* Wishlist */}
        <button
          onClick={handleWishlist}
          aria-label={inWishlist ? `Remove from wishlist` : `Add to wishlist`}
          aria-pressed={inWishlist}
          className={cn(
            "absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300",
            "opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0",
            inWishlist
              ? "bg-red-500 text-white opacity-100 translate-y-0"
              : "bg-white/90 backdrop-blur-sm text-neutral-500 hover:text-red-500 shadow-apple-sm"
          )}
        >
          <Heart size={14} className={inWishlist ? "fill-current" : ""} aria-hidden="true" />
        </button>

        {/* Top Rated Badge */}
        {product.rating.rate >= 4.5 && (
          <div className="absolute top-3 left-3 bg-amber-400 text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-0.5">
            <Star size={8} className="fill-current" aria-hidden="true" /> Top Rated
          </div>
        )}
      </Link>

      {/* Content */}
      <div className="p-4">
        {/* Category */}
        <p className="text-[11px] font-semibold text-neutral-400 uppercase tracking-widest mb-1.5">
          {CATEGORY_LABELS[product.category] || product.category}
        </p>

        {/* Title */}
        <Link href={`/products/${product.id}`} className="block focus-visible:outline-none focus-visible:underline">
          <h3 className="text-sm font-semibold text-neutral-900 line-clamp-2 leading-snug hover:text-blue-600 transition-colors mb-2" style={{ letterSpacing: "-0.01em" }}>
            {product.title}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex items-center gap-0.5" aria-label={`${product.rating.rate} out of 5`}>
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} size={11} aria-hidden="true"
                className={s <= Math.round(product.rating.rate) ? "text-amber-400 fill-amber-400" : "text-neutral-200 fill-neutral-200"} />
            ))}
          </div>
          <span className="text-[11px] text-neutral-400">({product.rating.count})</span>
        </div>

        {/* Price + Button */}
        <div className="flex items-center justify-between gap-2">
          <div>
            <span className="text-base font-bold text-neutral-900" style={{ letterSpacing: "-0.02em" }}>
              {formatCurrency(product.price)}
            </span>
          </div>
          <button
            onClick={handleAddToCart}
            aria-label={inCart ? `Add another to cart` : `Add ${product.title} to cart`}
            className={cn(
              "flex items-center gap-1.5 px-3 py-2 rounded-xl text-[12px] font-semibold transition-all duration-300",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-blue-500",
              addedFeedback
                ? "bg-emerald-500 text-white scale-95"
                : inCart
                ? "bg-blue-600 text-white shadow-sm shadow-blue-200"
                : "bg-neutral-100 text-neutral-700 hover:bg-blue-600 hover:text-white"
            )}
          >
            <ShoppingBag size={12} aria-hidden="true" />
            {addedFeedback ? "Added!" : inCart ? "In Cart" : "Add"}
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
