// ============================================================
// SHOPNEXT — Cart Hook
// ============================================================

"use client";

import { useCartStore } from "@/store/cartStore";
import { useUIStore } from "@/store/uiStore";
import { Product, UseCartReturn } from "@/types";
import { calculateCartTotals } from "@/lib/api";

export function useCart(): UseCartReturn & {
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
} {
  const {
    items,
    isOpen,
    addItem: storeAddItem,
    removeItem,
    updateQuantity,
    clearCart,
    openCart,
    closeCart,
    toggleCart,
    getTotalItems,
    getTotalPrice,
    isInCart,
  } = useCartStore();

  const { addToast } = useUIStore();
  const totals = calculateCartTotals(items);

  const addItem = (product: Product) => {
    storeAddItem(product);
    addToast({
      title: "Added to cart!",
      description: product.title.slice(0, 40) + "...",
      type: "success",
    });
  };

  return {
    items,
    isOpen,
    totalItems: getTotalItems(),
    totalPrice: getTotalPrice(),
    subtotal: totals.subtotal,
    shipping: totals.shipping,
    tax: totals.tax,
    total: totals.total,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    openCart,
    closeCart,
    toggleCart,
    isInCart,
  };
}
