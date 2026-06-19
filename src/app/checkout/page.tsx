// ============================================================
// SHOPNEXT — Checkout Page — Apple UI (CSR)
// ============================================================

"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, ArrowLeft, Lock, Package, Sparkles } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { ordersAPI } from "@/lib/api";
import { CheckoutSteps } from "@/components/checkout/CheckoutSteps";
import { ShippingForm } from "@/components/checkout/ShippingForm";
import { PaymentForm } from "@/components/checkout/PaymentForm";
import { formatCurrency } from "@/lib/utils";
import { CheckoutStep, ShippingAddress, PaymentInfo, Order } from "@/types";

export default function CheckoutPage() {
  const { items, subtotal, shipping, tax, total, clearCart } = useCart();
  const [step, setStep] = useState<CheckoutStep>("shipping");
  const [shippingAddress, setShippingAddress] = useState<ShippingAddress | null>(null);
  const [order, setOrder] = useState<Order | null>(null);

  if (items.length === 0 && step !== "confirmation") {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-4">
        <div className="text-center max-w-sm">
          <div className="w-24 h-24 rounded-[2rem] bg-neutral-100 flex items-center justify-center mx-auto mb-6">
            <Package size={40} className="text-neutral-300" aria-hidden="true" />
          </div>
          <h1 className="text-2xl font-bold text-neutral-900 mb-3" style={{ letterSpacing: "-0.03em" }}>Your bag is empty</h1>
          <p className="text-neutral-400 mb-8 text-sm">Add some items before checking out.</p>
          <Link href="/products" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-2xl text-sm hover:bg-blue-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
            Shop Now
          </Link>
        </div>
      </div>
    );
  }

  const handleShipping = (data: ShippingAddress) => {
    setShippingAddress(data);
    setStep("payment");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handlePayment = (_: PaymentInfo) => {
    setStep("review");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handlePlaceOrder = () => {
    if (!shippingAddress) return;
    const placed = ordersAPI.placeOrder(items, shippingAddress, "Credit Card", { subtotal, shipping, tax, total });
    setOrder(placed);
    clearCart();
    setStep("confirmation");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Confirmation
  if (step === "confirmation" && order) {
    return (
      <div className="min-h-screen bg-apple-gray flex items-center justify-center py-16 px-4">
        <div className="max-w-md w-full bg-white rounded-[2rem] p-10 text-center shadow-apple-lg" style={{ border: "0.5px solid rgba(0,0,0,0.06)" }}>
          <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={40} className="text-emerald-600" aria-hidden="true" />
          </div>
          <div className="inline-flex items-center gap-2 bg-amber-50 text-amber-700 text-xs font-bold px-3 py-1.5 rounded-full mb-5">
            <Sparkles size={12} aria-hidden="true" /> Order Confirmed!
          </div>
          <h1 className="text-3xl font-bold text-neutral-900 mb-3" style={{ letterSpacing: "-0.03em" }}>Thank you!</h1>
          <p className="text-neutral-400 text-sm mb-8 leading-relaxed">
            Your order has been placed successfully. We&apos;ll send you a confirmation email shortly.
          </p>
          <div className="bg-neutral-50 rounded-2xl p-5 mb-8 text-left space-y-3">
            {[
              { label: "Order ID", value: order.id, mono: true },
              { label: "Tracking", value: order.trackingNumber || "—", mono: true },
              { label: "Total Paid", value: formatCurrency(order.total), mono: false },
              { label: "Status", value: "Processing", mono: false, badge: true },
            ].map((row) => (
              <div key={row.label} className="flex justify-between items-center">
                <span className="text-xs text-neutral-400">{row.label}</span>
                {row.badge ? (
                  <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full">{row.value}</span>
                ) : (
                  <span className={`text-sm font-bold text-neutral-900 ${row.mono ? "font-mono text-xs" : ""}`}>{row.value}</span>
                )}
              </div>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/account?tab=orders"
              className="flex-1 inline-flex items-center justify-center bg-blue-600 text-white font-semibold py-3 rounded-2xl text-sm hover:bg-blue-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
              Track Order
            </Link>
            <Link href="/products"
              className="flex-1 inline-flex items-center justify-center bg-neutral-100 text-neutral-800 font-semibold py-3 rounded-2xl text-sm hover:bg-neutral-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-apple-gray">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link href="/cart" aria-label="Back to cart"
            className="p-2.5 rounded-2xl bg-white text-neutral-500 hover:text-neutral-900 shadow-apple-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            style={{ border: "0.5px solid rgba(0,0,0,0.06)" }}>
            <ArrowLeft size={18} aria-hidden="true" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-neutral-900" style={{ letterSpacing: "-0.03em" }}>Checkout</h1>
            <div className="flex items-center gap-1.5 mt-0.5">
              <Lock size={11} className="text-emerald-500" aria-hidden="true" />
              <p className="text-xs text-emerald-600 font-semibold">Secure checkout</p>
            </div>
          </div>
        </div>

        {/* Steps */}
        <div className="bg-white rounded-2xl p-5 mb-6 shadow-apple-sm" style={{ border: "0.5px solid rgba(0,0,0,0.06)" }}>
          <CheckoutSteps currentStep={step} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {/* Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-apple-sm" style={{ border: "0.5px solid rgba(0,0,0,0.06)" }}>
              {step === "shipping" && <ShippingForm onSubmit={handleShipping} />}
              {step === "payment" && <PaymentForm onSubmit={handlePayment} onBack={() => setStep("shipping")} />}
              {step === "review" && shippingAddress && (
                <div>
                  <h2 className="text-xl font-bold text-neutral-900 mb-6" style={{ letterSpacing: "-0.02em" }}>Review Your Order</h2>

                  {/* Shipping Summary */}
                  <div className="bg-neutral-50 rounded-2xl p-4 mb-5">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-sm font-bold text-neutral-900">Shipping to</h3>
                      <button onClick={() => setStep("shipping")} className="text-xs font-semibold text-blue-600 hover:text-blue-800 transition-colors focus-visible:outline-none focus-visible:underline">Edit</button>
                    </div>
                    <p className="text-sm text-neutral-500 leading-relaxed">
                      {shippingAddress.firstName} {shippingAddress.lastName}<br />
                      {shippingAddress.address}{shippingAddress.apartment ? `, ${shippingAddress.apartment}` : ""}<br />
                      {shippingAddress.city}, {shippingAddress.state} {shippingAddress.zipCode}, {shippingAddress.country}
                    </p>
                  </div>

                  {/* Items */}
                  <div className="space-y-3 mb-8">
                    {items.map((item) => (
                      <div key={item.product.id} className="flex items-center gap-3 p-3 bg-neutral-50 rounded-2xl">
                        <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-white shrink-0">
                          <Image src={item.product.image} alt={item.product.title} fill className="object-contain p-1" sizes="48px" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-neutral-900 line-clamp-1">{item.product.title}</p>
                          <p className="text-xs text-neutral-400">Qty: {item.quantity}</p>
                        </div>
                        <span className="text-sm font-bold text-neutral-900">{formatCurrency(item.product.price * item.quantity)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <button onClick={() => setStep("payment")}
                      className="flex items-center gap-2 px-5 py-3 bg-neutral-100 text-neutral-700 font-semibold rounded-2xl text-sm hover:bg-neutral-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400">
                      <ArrowLeft size={15} aria-hidden="true" /> Back
                    </button>
                    <button onClick={handlePlaceOrder}
                      className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white font-bold py-3 rounded-2xl text-[15px] hover:bg-blue-700 transition-all hover:scale-[1.01] shadow-lg shadow-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
                      <CheckCircle2 size={16} aria-hidden="true" /> Place Order — {formatCurrency(total)}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Summary Sidebar */}
          <div>
            <div className="bg-white rounded-2xl p-5 shadow-apple-sm sticky top-24" style={{ border: "0.5px solid rgba(0,0,0,0.06)" }}>
              <h2 className="font-bold text-neutral-900 mb-4 text-[15px]" style={{ letterSpacing: "-0.01em" }}>Order Summary</h2>
              <div className="space-y-3 mb-4">
                {items.map((item) => (
                  <div key={item.product.id} className="flex items-center gap-2.5">
                    <div className="relative w-10 h-10 rounded-xl overflow-hidden bg-neutral-50 shrink-0">
                      <Image src={item.product.image} alt={item.product.title} fill className="object-contain p-1" sizes="40px" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-neutral-800 line-clamp-1">{item.product.title}</p>
                      <p className="text-[11px] text-neutral-400">×{item.quantity}</p>
                    </div>
                    <span className="text-xs font-bold text-neutral-900">{formatCurrency(item.product.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-neutral-100 pt-3 space-y-2">
                {[
                  { label: "Subtotal", value: formatCurrency(subtotal) },
                  { label: "Shipping", value: shipping === 0 ? "Free" : formatCurrency(shipping), green: shipping === 0 },
                  { label: "Tax (8%)", value: formatCurrency(tax) },
                ].map((row) => (
                  <div key={row.label} className="flex justify-between text-sm text-neutral-500">
                    <span>{row.label}</span>
                    <span className={`font-semibold ${row.green ? "text-emerald-600" : "text-neutral-900"}`}>{row.value}</span>
                  </div>
                ))}
                <div className="flex justify-between pt-2 border-t border-neutral-100">
                  <span className="font-bold text-neutral-900">Total</span>
                  <span className="text-lg font-bold text-neutral-900" style={{ letterSpacing: "-0.02em" }}>{formatCurrency(total)}</span>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-neutral-100 flex items-center justify-center gap-1.5 text-xs text-neutral-400">
                <Lock size={11} className="text-neutral-300" aria-hidden="true" />
                SSL secure · Encrypted checkout
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
