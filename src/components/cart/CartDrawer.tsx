"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { X, ShoppingBag, ArrowRight, ShoppingCart, Truck } from "lucide-react";
import { cn, formatCurrency } from "@/lib/utils";
import { useCart } from "@/hooks/useCart";
import { CartItem } from "./CartItem";

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, subtotal, shipping, tax, total, totalItems } = useCart();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      setTimeout(() => closeRef.current?.focus(), 100);
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === "Escape" && isOpen) closeCart(); };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [isOpen, closeCart]);

  return (
    <>
      <div
        className={cn("fixed inset-0 bg-black/50 backdrop-blur-sm z-[300] transition-opacity duration-300", isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none")}
        onClick={closeCart}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Shopping cart — ${totalItems} item${totalItems !== 1 ? "s" : ""}`}
        className={cn("fixed top-0 right-0 h-full w-full max-w-md bg-white z-[400] flex flex-col shadow-2xl transition-transform duration-300 ease-out", isOpen ? "translate-x-0" : "translate-x-full")}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-neutral-100 shrink-0">
          <div className="flex items-center gap-2.5">
            <ShoppingCart size={20} className="text-indigo-600" aria-hidden="true" />
            <h2 className="text-base font-bold text-neutral-900">Shopping Cart</h2>
            {totalItems > 0 && (
              <span className="w-5 h-5 rounded-full bg-indigo-600 text-white text-[11px] font-bold flex items-center justify-center" aria-label={`${totalItems} items`}>
                {totalItems}
              </span>
            )}
          </div>
          <button ref={closeRef} onClick={closeCart} aria-label="Close cart"
            className="p-2 rounded-xl text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500">
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        {/* Free Shipping Bar */}
        {items.length > 0 && (
          <div className="px-5 py-3 bg-indigo-50 border-b border-indigo-100 shrink-0">
            {shipping === 0 ? (
              <p className="text-xs text-indigo-700 font-medium flex items-center gap-1.5">
                <Truck size={13} aria-hidden="true" /> You qualify for free shipping!
              </p>
            ) : (
              <div>
                <p className="text-xs text-indigo-600 font-medium mb-1.5 flex items-center gap-1.5">
                  <Truck size={13} aria-hidden="true" /> Spend {formatCurrency(100 - subtotal)} more for free shipping
                </p>
                <div className="w-full h-1.5 bg-indigo-100 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-500 rounded-full transition-all duration-500" style={{ width: `${Math.min((subtotal / 100) * 100, 100)}%` }} />
                </div>
              </div>
            )}
          </div>
        )}

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-10">
              <div className="w-20 h-20 rounded-2xl bg-neutral-100 flex items-center justify-center mb-4">
                <ShoppingBag size={36} className="text-neutral-300" aria-hidden="true" />
              </div>
              <h3 className="text-base font-semibold text-neutral-900 mb-2">Your cart is empty</h3>
              <p className="text-sm text-neutral-500 mb-6">Add some products to get started!</p>
              <Link href="/products" onClick={closeCart}
                className="inline-flex items-center gap-2 bg-indigo-600 text-white font-semibold px-4 py-2 rounded-xl text-sm hover:bg-indigo-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500">
                Browse Products <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <div role="list">
              {items.map((item) => (
                <div key={item.product.id} role="listitem">
                  <CartItem item={item} onRemove={removeItem} onUpdateQuantity={updateQuantity} />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-5 py-4 border-t border-neutral-100 shrink-0 space-y-3">
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-neutral-600">
                <span>Subtotal</span>
                <span className="font-medium text-neutral-900">{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm text-neutral-600">
                <span>Shipping</span>
                <span className={cn("font-medium", shipping === 0 ? "text-emerald-600" : "text-neutral-900")}>
                  {shipping === 0 ? "Free" : formatCurrency(shipping)}
                </span>
              </div>
              <div className="flex justify-between text-sm text-neutral-600">
                <span>Tax (8%)</span>
                <span className="font-medium text-neutral-900">{formatCurrency(tax)}</span>
              </div>
              <div className="flex justify-between text-base font-bold text-neutral-900 pt-2 border-t border-neutral-100">
                <span>Total</span>
                <span>{formatCurrency(total)}</span>
              </div>
            </div>
            <div className="space-y-2.5">
              <Link href="/checkout" onClick={closeCart}
                className="w-full inline-flex items-center justify-center gap-2 bg-indigo-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-indigo-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 shadow-lg shadow-indigo-200">
                Proceed to Checkout <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link href="/cart" onClick={closeCart}
                className="w-full inline-flex items-center justify-center text-sm text-neutral-500 hover:text-neutral-700 py-1 transition-colors focus-visible:outline-none focus-visible:underline">
                View Full Cart
              </Link>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default CartDrawer;
