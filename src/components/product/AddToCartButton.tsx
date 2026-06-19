"use client";
import React, { useState } from "react";
import { ShoppingCart, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCart } from "@/hooks/useCart";
import { Product } from "@/types";

export function AddToCartButton({ product }: { product: Product }) {
  const { addItem, isInCart, getItemQuantity } = useCart();
  const [added, setAdded] = useState(false);
  const inCart = isInCart(product.id);
  const qty = getItemQuantity(product.id);

  const handleAdd = () => {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <button
      onClick={handleAdd}
      aria-label={inCart ? `Add another ${product.title} to cart (${qty} in cart)` : `Add ${product.title} to cart`}
      className={cn(
        "flex-1 h-12 rounded-xl font-semibold text-sm flex items-center justify-center gap-2.5 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        added
          ? "bg-emerald-600 text-white focus-visible:ring-emerald-500 scale-95"
          : inCart
          ? "bg-indigo-700 text-white hover:bg-indigo-800 focus-visible:ring-indigo-500 shadow-lg shadow-indigo-200"
          : "bg-indigo-600 text-white hover:bg-indigo-700 focus-visible:ring-indigo-500 shadow-lg shadow-indigo-200 hover:shadow-xl hover:scale-[1.02]"
      )}
    >
      {added ? (
        <><Check size={18} aria-hidden="true" /> Added to Cart!</>
      ) : (
        <><ShoppingCart size={18} aria-hidden="true" /> {inCart ? `Add More (${qty} in cart)` : "Add to Cart"}</>
      )}
    </button>
  );
}
export default AddToCartButton;
