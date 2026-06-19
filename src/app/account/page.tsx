// ============================================================
// SHOPNEXT — Account Page — Apple UI (SSR)
// ============================================================

"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { Package, Heart, Settings, LogOut, ChevronRight, Star, Truck, CheckCircle2, Clock, XCircle, ShoppingBag, User, Edit3 } from "lucide-react";
import { useWishlist } from "@/hooks/useWishlist";
import { ordersAPI } from "@/lib/api";
import { Order } from "@/types";
import { formatCurrency, formatDate, cn } from "@/lib/utils";
import { useCart } from "@/hooks/useCart";
import { ProductCard } from "@/components/product/ProductCard";

const MOCK_USER = {
  name: "Mohammad Riyaz",
  email: "riyaz7799@email.com",
  phone: "+91 98765 43210",
  memberSince: "January 2024",
  totalOrders: 12,
  totalSpent: 1249.99,
  initials: "MR",
};

const STATUS_CONFIG: Record<string, { icon: React.ElementType; cls: string; label: string }> = {
  pending:    { icon: Clock,         cls: "bg-amber-50 text-amber-600",   label: "Pending" },
  processing: { icon: Clock,         cls: "bg-blue-50 text-blue-600",     label: "Processing" },
  shipped:    { icon: Truck,         cls: "bg-indigo-50 text-indigo-600", label: "Shipped" },
  delivered:  { icon: CheckCircle2,  cls: "bg-emerald-50 text-emerald-600", label: "Delivered" },
  cancelled:  { icon: XCircle,       cls: "bg-red-50 text-red-500",       label: "Cancelled" },
  refunded:   { icon: XCircle,       cls: "bg-orange-50 text-orange-500", label: "Refunded" },
};

type Tab = "overview" | "orders" | "wishlist" | "settings";

const TABS: { id: Tab; label: string; icon: React.ElementType }[] = [
  { id: "overview",  label: "Overview",  icon: User },
  { id: "orders",    label: "Orders",    icon: Package },
  { id: "wishlist",  label: "Wishlist",  icon: Heart },
  { id: "settings",  label: "Settings",  icon: Settings },
];

export default function AccountPage() {
  const searchParams = useSearchParams();
  const tabParam = (searchParams.get("tab") as Tab) || "overview";
  const [activeTab, setActiveTab] = useState<Tab>(tabParam);
  const [orders, setOrders] = useState<Order[]>([]);
  const { items: wishlistItems } = useWishlist();
  const { addItem } = useCart();

  useEffect(() => { setOrders(ordersAPI.getAll()); }, []);
  useEffect(() => { setActiveTab((searchParams.get("tab") as Tab) || "overview"); }, [searchParams]);

  return (
    <div className="min-h-screen bg-apple-gray">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* Profile Hero */}
        <div className="relative overflow-hidden bg-apple-dark rounded-[2rem] p-8 mb-8 text-white">
          <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
            <div className="absolute top-0 right-0 w-80 h-80 rounded-full opacity-10" style={{ background: "radial-gradient(circle, #0071e3, transparent 70%)", transform: "translate(20%,-20%)" }} />
          </div>
          <div className="relative flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-xl font-bold text-white shadow-lg shrink-0" aria-hidden="true">
              {MOCK_USER.initials}
            </div>
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-white" style={{ letterSpacing: "-0.03em" }}>{MOCK_USER.name}</h1>
              <p className="text-neutral-400 text-sm mt-0.5">{MOCK_USER.email}</p>
              <p className="text-neutral-500 text-xs mt-1">Member since {MOCK_USER.memberSince}</p>
            </div>
            <div className="flex gap-8 sm:gap-10">
              {[
                { value: MOCK_USER.totalOrders, label: "Orders" },
                { value: wishlistItems.length, label: "Wishlist" },
                { value: formatCurrency(MOCK_USER.totalSpent), label: "Spent" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-2xl font-bold text-white" style={{ letterSpacing: "-0.03em" }}>{stat.value}</p>
                  <p className="text-neutral-400 text-xs mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="lg:w-52 shrink-0">
            <nav aria-label="Account navigation">
              <div className="bg-white rounded-2xl overflow-hidden shadow-apple-sm" style={{ border: "0.5px solid rgba(0,0,0,0.06)" }}>
                {TABS.map((tab) => (
                  <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                    aria-current={activeTab === tab.id ? "page" : undefined}
                    className={cn(
                      "w-full flex items-center gap-3 px-4 py-3.5 text-sm font-medium transition-colors text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500",
                      activeTab === tab.id ? "bg-blue-50 text-blue-700" : "text-neutral-600 hover:bg-neutral-50"
                    )}>
                    <tab.icon size={15} aria-hidden="true" />
                    {tab.label}
                    {activeTab === tab.id && <ChevronRight size={13} className="ml-auto text-blue-400" aria-hidden="true" />}
                  </button>
                ))}
                <div className="border-t border-neutral-100">
                  <button className="w-full flex items-center gap-3 px-4 py-3.5 text-sm font-medium text-red-400 hover:bg-red-50 hover:text-red-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-red-400">
                    <LogOut size={15} aria-hidden="true" /> Sign Out
                  </button>
                </div>
              </div>
            </nav>
          </aside>

          {/* Main */}
          <main className="flex-1 min-w-0">

            {/* OVERVIEW */}
            {activeTab === "overview" && (
              <div className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[
                    { label: "Total Orders", value: MOCK_USER.totalOrders, icon: Package, color: "bg-blue-50 text-blue-600" },
                    { label: "Wishlist Items", value: wishlistItems.length, icon: Heart, color: "bg-red-50 text-red-500" },
                    { label: "Total Spent", value: formatCurrency(MOCK_USER.totalSpent), icon: ShoppingBag, color: "bg-emerald-50 text-emerald-600" },
                  ].map((s) => (
                    <div key={s.label} className="bg-white rounded-2xl p-5 shadow-apple-sm" style={{ border: "0.5px solid rgba(0,0,0,0.06)" }}>
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${s.color}`}>
                        <s.icon size={18} aria-hidden="true" />
                      </div>
                      <p className="text-2xl font-bold text-neutral-900" style={{ letterSpacing: "-0.03em" }}>{s.value}</p>
                      <p className="text-sm text-neutral-400 mt-0.5">{s.label}</p>
                    </div>
                  ))}
                </div>

                {/* Recent Orders */}
                <div className="bg-white rounded-2xl shadow-apple-sm overflow-hidden" style={{ border: "0.5px solid rgba(0,0,0,0.06)" }}>
                  <div className="flex items-center justify-between px-5 py-4 border-b border-neutral-100">
                    <h2 className="font-bold text-neutral-900 text-[15px]" style={{ letterSpacing: "-0.01em" }}>Recent Orders</h2>
                    <button onClick={() => setActiveTab("orders")} className="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-1 focus-visible:outline-none focus-visible:underline">
                      View all <ChevronRight size={12} aria-hidden="true" />
                    </button>
                  </div>
                  {orders.slice(0, 3).map((order) => {
                    const cfg = STATUS_CONFIG[order.status] || STATUS_CONFIG.pending;
                    return (
                      <div key={order.id} className="flex items-center gap-4 px-5 py-4 border-b border-neutral-50 last:border-0 hover:bg-neutral-50 transition-colors">
                        <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${cfg.cls}`}>
                          <cfg.icon size={15} aria-hidden="true" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-mono font-semibold text-neutral-700 truncate">{order.id}</p>
                          <p className="text-xs text-neutral-400 mt-0.5">{formatDate(order.createdAt)}</p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="text-sm font-bold text-neutral-900">{formatCurrency(order.total)}</p>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full mt-0.5 inline-block ${cfg.cls}`}>{cfg.label}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ORDERS */}
            {activeTab === "orders" && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-neutral-900 mb-6" style={{ letterSpacing: "-0.03em" }}>Order History</h2>
                {orders.length === 0 ? (
                  <div className="bg-white rounded-2xl p-16 text-center shadow-apple-sm" style={{ border: "0.5px solid rgba(0,0,0,0.06)" }}>
                    <Package size={40} className="text-neutral-300 mx-auto mb-4" aria-hidden="true" />
                    <h3 className="font-bold text-neutral-900 mb-2">No orders yet</h3>
                    <p className="text-sm text-neutral-400 mb-6">Your orders will appear here once you make a purchase.</p>
                    <Link href="/products" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-5 py-2.5 rounded-2xl text-sm hover:bg-blue-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
                      Start Shopping
                    </Link>
                  </div>
                ) : orders.map((order) => {
                  const cfg = STATUS_CONFIG[order.status] || STATUS_CONFIG.pending;
                  return (
                    <div key={order.id} className="bg-white rounded-2xl p-6 shadow-apple-sm" style={{ border: "0.5px solid rgba(0,0,0,0.06)" }}>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                        <div>
                          <p className="text-sm font-mono font-bold text-neutral-900">{order.id}</p>
                          <p className="text-xs text-neutral-400 mt-0.5">{formatDate(order.createdAt)}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className={`text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 ${cfg.cls}`}>
                            <cfg.icon size={11} aria-hidden="true" /> {cfg.label}
                          </span>
                          <span className="text-lg font-bold text-neutral-900" style={{ letterSpacing: "-0.02em" }}>{formatCurrency(order.total)}</span>
                        </div>
                      </div>
                      {order.trackingNumber && (
                        <p className="text-xs text-neutral-400">
                          Tracking: <span className="font-mono font-semibold text-blue-600">{order.trackingNumber}</span>
                        </p>
                      )}
                      <p className="text-xs text-neutral-400 mt-1">
                        Shipped to: {order.shippingAddress.city}, {order.shippingAddress.country}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}

            {/* WISHLIST */}
            {activeTab === "wishlist" && (
              <div>
                <h2 className="text-2xl font-bold text-neutral-900 mb-6" style={{ letterSpacing: "-0.03em" }}>
                  My Wishlist <span className="text-neutral-300 font-normal">({wishlistItems.length})</span>
                </h2>
                {wishlistItems.length === 0 ? (
                  <div className="bg-white rounded-2xl p-16 text-center shadow-apple-sm" style={{ border: "0.5px solid rgba(0,0,0,0.06)" }}>
                    <Heart size={40} className="text-neutral-300 mx-auto mb-4" aria-hidden="true" />
                    <h3 className="font-bold text-neutral-900 mb-2">Your wishlist is empty</h3>
                    <p className="text-sm text-neutral-400 mb-6">Save items you love by tapping the heart icon.</p>
                    <Link href="/products" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-5 py-2.5 rounded-2xl text-sm hover:bg-blue-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
                      Explore Products
                    </Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                    {wishlistItems.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* SETTINGS */}
            {activeTab === "settings" && (
              <div className="space-y-5">
                <h2 className="text-2xl font-bold text-neutral-900" style={{ letterSpacing: "-0.03em" }}>Account Settings</h2>
                <div className="bg-white rounded-2xl p-6 shadow-apple-sm" style={{ border: "0.5px solid rgba(0,0,0,0.06)" }}>
                  <h3 className="font-bold text-neutral-900 mb-5 flex items-center gap-2">
                    <Edit3 size={15} className="text-blue-600" aria-hidden="true" /> Personal Information
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { id: "fullName", label: "Full Name", value: MOCK_USER.name, type: "text" },
                      { id: "email", label: "Email Address", value: MOCK_USER.email, type: "email" },
                      { id: "phone", label: "Phone Number", value: MOCK_USER.phone, type: "tel" },
                      { id: "dob", label: "Date of Birth", value: "", type: "date" },
                    ].map((field) => (
                      <div key={field.id}>
                        <label htmlFor={field.id} className="block text-xs font-semibold text-neutral-500 uppercase tracking-widest mb-1.5">
                          {field.label}
                        </label>
                        <input id={field.id} type={field.type} defaultValue={field.value}
                          aria-label={field.label}
                          className="w-full h-11 px-4 rounded-2xl bg-neutral-100 text-neutral-900 text-sm border-none focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all" />
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 pt-5 border-t border-neutral-100">
                    <button className="bg-blue-600 text-white font-semibold px-6 py-2.5 rounded-2xl text-sm hover:bg-blue-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
                      Save Changes
                    </button>
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
