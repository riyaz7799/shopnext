// ============================================================
// SHOPNEXT — Wishlist Hook
// ============================================================

"use client";

import { useWishlistStore } from "@/store/wishlistStore";
import { useUIStore } from "@/store/uiStore";
import { Product, UseWishlistReturn } from "@/types";

export function useWishlist(): UseWishlistReturn {
  const { items, addItem: storeAdd, removeItem: storeRemove, toggleItem: storeToggle, isInWishlist } = useWishlistStore();
  const { addToast } = useUIStore();

  const addItem = (product: Product) => {
    storeAdd(product);
    addToast({ title: "Added to wishlist!", description: product.title.slice(0, 40) + "...", type: "info" });
  };

  const removeItem = (productId: number) => {
    storeRemove(productId);
    addToast({ title: "Removed from wishlist", type: "info" });
  };

  const toggleItem = (product: Product) => {
    const wasInWishlist = isInWishlist(product.id);
    storeToggle(product);
    addToast({
      title: wasInWishlist ? "Removed from wishlist" : "Added to wishlist!",
      description: wasInWishlist ? undefined : product.title.slice(0, 40) + "...",
      type: wasInWishlist ? "info" : "success",
    });
  };

  return { items, addItem, removeItem, toggleItem, isInWishlist };
}
