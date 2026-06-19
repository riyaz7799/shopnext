"use client";
import React from "react";
import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";
import { useWishlist } from "@/hooks/useWishlist";
import { Product } from "@/types";

export function WishlistButton({ product }: { product: Product }) {
  const { toggleItem, isInWishlist } = useWishlist();
  const inWishlist = isInWishlist(product.id);

  return (
    <button
      onClick={() => toggleItem(product)}
      aria-label={inWishlist ? `Remove ${product.title} from wishlist` : `Add ${product.title} to wishlist`}
      aria-pressed={inWishlist}
      className={cn(
        "w-12 h-12 rounded-xl border-2 flex items-center justify-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        inWishlist
          ? "bg-red-50 border-red-400 text-red-500 hover:bg-red-100 focus-visible:ring-red-400"
          : "bg-white border-neutral-200 text-neutral-400 hover:border-red-300 hover:text-red-400 hover:bg-red-50 focus-visible:ring-red-400"
      )}
    >
      <Heart size={18} className={inWishlist ? "fill-current" : ""} aria-hidden="true" />
    </button>
  );
}
export default WishlistButton;
