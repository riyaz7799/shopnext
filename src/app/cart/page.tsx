// ============================================================
// SHOPNEXT — Cart Page — Apple UI (CSR)
// ============================================================

"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ShoppingBag, ArrowLeft, ArrowRight, Trash2, Minus, Plus, Tag, Truck, Shield } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { formatCurrency } from "@/lib/utils";

export default function CartPage() {
  const { items, removeItem, updateQuantity, clearCart, subtotal, shipping, tax, total, totalItems } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-4">
        <div className="text-center max-w-sm">
          <div className="w-28 h-28 rounded-[2rem] bg-neutral-100 flex items-center justify-center mx-auto mb-8">
            <ShoppingBag size={48} className="text-neutral-300" aria-hidden="true" />
          </div>
          <h1 className="text-3xl font-bold text-neutral-900 mb-3" style={{ letterSpacing: "-0.03em" }}>Your bag is empty</h1>
          <p className="text-neutral-400 mb-10 text-[15px] leading-relaxed">
            Looks like you haven&apos;t added anything yet. Discover our amazing products.
          </p>
          <Link href="/products"
            className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-8 py-4 rounded-2xl text-[15px] hover:bg-blue-700 transition-all duration-200 hover:scale-[1.02] shadow-lg shadow-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2">
            Start Shopping <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-apple-gray">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-4xl font-bold text-neutral-900" style={{ letterSpacing: "-0.03em" }}>Shopping Bag</h1>
            <p className="text-neutral-400 mt-1.5 text-sm">{totalItems} item{totalItems !== 1 ? "s" : ""}</p>
          </div>
          <button onClick={clearCart} aria-label="Clear all items"
            className="flex items-center gap-1.5 text-sm text-red-400 hover:text-red-600 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 rounded-xl px-3 py-1.5 hover:bg-red-50">
            <Trash2 size={13} aria-hidden="true" /> Clear All
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Items */}
          <div className="lg:col-span-2 space-y-3">
            {items.map((item) => (
              <div key={item.product.id}
                className="bg-white rounded-3xl p-5 flex items-start gap-4 shadow-apple-sm transition-all hover:shadow-apple"
                style={{ border: "0.5px solid rgba(0,0,0,0.06)" }}>

                {/* Image */}
                <Link href={`/products/${item.product.id}`} className="relative w-24 h-24 bg-neutral-50 rounded-2xl overflow-hidden shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" aria-label={item.product.title}>
                  <Image src={item.product.image} alt={item.product.title} fill className="object-contain p-2" sizes="96px" />
                </Link>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold text-neutral-400 uppercase tracking-widest mb-1 capitalize">{item.product.category}</p>
                      <Link href={`/products/${item.product.id}`}
                        className="text-sm font-semibold text-neutral-900 line-clamp-2 leading-snug hover:text-blue-600 transition-colors focus-visible:outline-none focus-visible:underline">
                        {item.product.title}
                      </Link>
                    </div>
                    <button onClick={() => removeItem(item.product.id)} aria-label={`Remove ${item.product.title}`}
                      className="shrink-0 p-1.5 rounded-xl text-neutral-300 hover:text-red-400 hover:bg-red-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400">
                      <Trash2 size={13} aria-hidden="true" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    {/* Quantity */}
                    <div className="flex items-center gap-0 bg-neutral-100 rounded-2xl overflow-hidden" role="group" aria-label={`Quantity for ${item.product.title}`}>
                      <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        disabled={item.quantity <= 1} aria-label="Decrease"
                        className="w-9 h-9 flex items-center justify-center text-neutral-500 hover:bg-neutral-200 disabled:opacity-30 disabled:cursor-not-allowed transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500">
                        <Minus size={12} aria-hidden="true" />
                      </button>
                      <span className="w-8 text-center text-sm font-bold text-neutral-900" aria-live="polite">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        aria-label="Increase"
                        className="w-9 h-9 flex items-center justify-center text-neutral-500 hover:bg-neutral-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500">
                        <Plus size={12} aria-hidden="true" />
                      </button>
                    </div>

                    {/* Price */}
                    <div className="text-right">
                      <p className="text-base font-bold text-neutral-900" style={{ letterSpacing: "-0.02em" }}>
                        {formatCurrency(item.product.price * item.quantity)}
                      </p>
                      {item.quantity > 1 && (
                        <p className="text-xs text-neutral-400">{formatCurrency(item.product.price)} each</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <Link href="/products"
              className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors mt-2 focus-visible:outline-none focus-visible:underline">
              <ArrowLeft size={14} aria-hidden="true" /> Continue Shopping
            </Link>
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-white rounded-3xl p-6 shadow-apple-sm sticky top-24" style={{ border: "0.5px solid rgba(0,0,0,0.06)" }}>
              <h2 className="text-lg font-bold text-neutral-900 mb-6" style={{ letterSpacing: "-0.02em" }}>Order Summary</h2>

              {/* Free shipping progress */}
              {shipping > 0 && (
                <div className="bg-blue-50 rounded-2xl px-4 py-3 mb-5">
                  <p className="text-xs font-semibold text-blue-700 flex items-center gap-1.5 mb-2">
                    <Truck size={12} aria-hidden="true" /> Add {formatCurrency(100 - subtotal)} for free shipping
                  </p>
                  <div className="w-full h-1.5 bg-blue-100 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 rounded-full transition-all duration-500" style={{ width: `${Math.min((subtotal / 100) * 100, 100)}%` }} aria-hidden="true" />
                  </div>
                </div>
              )}
              {shipping === 0 && (
                <div className="bg-emerald-50 rounded-2xl px-4 py-3 mb-5 flex items-center gap-2">
                  <Truck size={14} className="text-emerald-600 shrink-0" aria-hidden="true" />
                  <p className="text-xs font-semibold text-emerald-700">You qualify for free shipping! 🎉</p>
                </div>
              )}

              {/* Totals */}
              <div className="space-y-3 mb-5">
                <div className="flex justify-between text-sm text-neutral-500">
                  <span>Subtotal ({totalItems} item{totalItems !== 1 ? "s" : ""})</span>
                  <span className="font-semibold text-neutral-900">{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm text-neutral-500">
                  <span>Shipping</span>
                  <span className={`font-semibold ${shipping === 0 ? "text-emerald-600" : "text-neutral-900"}`}>
                    {shipping === 0 ? "Free" : formatCurrency(shipping)}
                  </span>
                </div>
                <div className="flex justify-between text-sm text-neutral-500">
                  <span>Tax (8%)</span>
                  <span className="font-semibold text-neutral-900">{formatCurrency(tax)}</span>
                </div>
                <div className="h-px bg-neutral-100" aria-hidden="true" />
                <div className="flex justify-between">
                  <span className="font-bold text-neutral-900">Total</span>
                  <span className="text-xl font-bold text-neutral-900" style={{ letterSpacing: "-0.03em" }}>{formatCurrency(total)}</span>
                </div>
              </div>

              {/* Promo */}
              <div className="mb-5">
                <label htmlFor="promo" className="text-xs font-semibold text-neutral-500 uppercase tracking-widest block mb-2">
                  <Tag size={11} className="inline mr-1" aria-hidden="true" /> Promo Code
                </label>
                <div className="flex gap-2">
                  <input id="promo" type="text" placeholder="Enter code" aria-label="Promo code"
                    className="flex-1 h-10 px-4 rounded-2xl text-sm bg-neutral-100 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-blue-500 border-none" />
                  <button className="h-10 px-4 bg-neutral-900 text-white text-xs font-bold rounded-2xl hover:bg-neutral-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 whitespace-nowrap">
                    Apply
                  </button>
                </div>
              </div>

              {/* Checkout Button */}
              <Link href="/checkout"
                className="w-full inline-flex items-center justify-center gap-2 bg-blue-600 text-white font-bold py-4 rounded-2xl text-[15px] hover:bg-blue-700 transition-all duration-200 hover:scale-[1.01] shadow-lg shadow-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2">
                Checkout <ArrowRight size={16} aria-hidden="true" />
              </Link>

              {/* Trust */}
              <div className="mt-5 flex items-center justify-center gap-1.5 text-xs text-neutral-400">
                <Shield size={12} className="text-neutral-300" aria-hidden="true" />
                Secure checkout · SSL encrypted
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
