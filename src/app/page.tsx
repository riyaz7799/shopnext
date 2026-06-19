// ============================================================
// SHOPNEXT — Home Page — Apple-Level UI
// ============================================================

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Star, Shield, Truck, RotateCcw, ChevronRight, Zap } from "lucide-react";
import { productsAPI } from "@/lib/api";
import { ProductCard } from "@/components/product/ProductCard";
import { generateOrganizationJSONLD } from "@/lib/seo";

export const revalidate = 600;

const CATEGORIES = [
  { key: "electronics", label: "Electronics", emoji: "⚡", desc: "Gadgets & Tech", gradient: "from-blue-500 to-cyan-500", href: "/products?category=electronics" },
  { key: "jewelery", label: "Jewellery", emoji: "💎", desc: "Fine & Fashion", gradient: "from-purple-500 to-pink-500", href: "/products?category=jewelery" },
  { key: "men's clothing", label: "Men's", emoji: "👔", desc: "Style & Comfort", gradient: "from-slate-700 to-slate-900", href: "/products?category=men's clothing" },
  { key: "women's clothing", label: "Women's", emoji: "👗", desc: "Elegant & Trendy", gradient: "from-rose-500 to-orange-400", href: "/products?category=women's clothing" },
];

const FEATURES = [
  { icon: Truck, title: "Free Delivery", desc: "On orders over $100", color: "bg-blue-50 text-blue-600" },
  { icon: Shield, title: "Buyer Protection", desc: "100% secure checkout", color: "bg-emerald-50 text-emerald-600" },
  { icon: RotateCcw, title: "Easy Returns", desc: "30-day hassle free", color: "bg-amber-50 text-amber-600" },
  { icon: Zap, title: "Fast Shipping", desc: "Express 2-day delivery", color: "bg-purple-50 text-purple-600" },
];

const TESTIMONIALS = [
  { name: "Sarah M.", rating: 5, text: "ShopNext changed how I shop online. The UI is incredibly clean and checkout was seamless. Products arrived next day!", avatar: "S" },
  { name: "James R.", rating: 5, text: "Absolutely love the experience. It feels as polished as shopping directly from Apple. Fast, easy, reliable.", avatar: "J" },
  { name: "Priya K.", rating: 5, text: "The product quality is outstanding and prices are fair. I recommend ShopNext to all my friends and family.", avatar: "P" },
];

export default async function HomePage() {
  const [featured, allProducts] = await Promise.all([
    productsAPI.getFeatured(),
    productsAPI.getAllSSR(),
  ]);
  const topRated = [...allProducts].sort((a, b) => b.rating.rate - a.rating.rate).slice(0, 4);
  const jsonLD = generateOrganizationJSONLD();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLD) }} />

      {/* ── HERO ──────────────────────────────────────────────── */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-white" aria-label="Hero">
        {/* Subtle background gradient */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full opacity-[0.07]" style={{ background: "radial-gradient(circle, #0071e3, transparent 70%)", transform: "translate(20%, -20%)" }} />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-[0.05]" style={{ background: "radial-gradient(circle, #5856d6, transparent 70%)", transform: "translate(-20%, 20%)" }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Left */}
            <div>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-6 animate-fade-up">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500" aria-hidden="true" />
                New Collection Available Now
              </div>

              <h1 className="animate-fade-up stagger-1 text-[56px] sm:text-[72px] font-bold leading-[1.02] tracking-[-0.04em] text-neutral-900 mb-6">
                Shop<br />
                <span className="text-gradient-blue">Smarter.</span><br />
                Live Better.
              </h1>

              <p className="animate-fade-up stagger-2 text-lg text-neutral-500 leading-relaxed mb-10 max-w-md" style={{ letterSpacing: "-0.01em" }}>
                Discover thousands of premium products curated for quality, style, and value. Fast delivery, easy returns — always.
              </p>

              <div className="animate-fade-up stagger-3 flex flex-wrap gap-3">
                <Link href="/products"
                  className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-7 py-3.5 rounded-2xl text-[15px] hover:bg-blue-700 transition-all duration-200 shadow-lg shadow-blue-200 hover:shadow-xl hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                  style={{ letterSpacing: "-0.01em" }}>
                  Shop Now <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link href="/products?category=electronics"
                  className="inline-flex items-center gap-2 bg-neutral-100 text-neutral-800 font-semibold px-7 py-3.5 rounded-2xl text-[15px] hover:bg-neutral-200 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 focus-visible:ring-offset-2"
                  style={{ letterSpacing: "-0.01em" }}>
                  View Electronics
                </Link>
              </div>

              {/* Trust row */}
              <div className="animate-fade-up stagger-4 flex items-center gap-6 mt-12 pt-10 border-t border-neutral-100">
                <div>
                  <p className="text-2xl font-bold text-neutral-900" style={{ letterSpacing: "-0.03em" }}>50K+</p>
                  <p className="text-xs text-neutral-400 mt-0.5">Happy Customers</p>
                </div>
                <div className="w-px h-8 bg-neutral-200" aria-hidden="true" />
                <div>
                  <p className="text-2xl font-bold text-neutral-900" style={{ letterSpacing: "-0.03em" }}>4.9★</p>
                  <p className="text-xs text-neutral-400 mt-0.5">Average Rating</p>
                </div>
                <div className="w-px h-8 bg-neutral-200" aria-hidden="true" />
                <div>
                  <p className="text-2xl font-bold text-neutral-900" style={{ letterSpacing: "-0.03em" }}>99%</p>
                  <p className="text-xs text-neutral-400 mt-0.5">Satisfaction</p>
                </div>
              </div>
            </div>

            {/* Right — Floating Product Cards */}
            <div className="hidden lg:block relative h-[580px]" aria-hidden="true">
              {/* Large card */}
              <div className="absolute top-8 right-8 w-56 bg-white rounded-3xl shadow-apple-xl p-5 animate-fade-up stagger-2">
                <div className="w-full h-36 bg-neutral-50 rounded-2xl flex items-center justify-center mb-3 overflow-hidden">
                  <img src={featured[0]?.image} alt="" className="h-28 w-28 object-contain" />
                </div>
                <p className="text-xs font-semibold text-neutral-900 line-clamp-1">{featured[0]?.title.slice(0,30)}...</p>
                <p className="text-sm font-bold text-blue-600 mt-1">${featured[0]?.price.toFixed(2)}</p>
                <div className="flex items-center gap-1 mt-1">
                  {[1,2,3,4,5].map(s => <Star key={s} size={10} className={s <= Math.round(featured[0]?.rating.rate || 0) ? "text-amber-400 fill-amber-400" : "text-neutral-200 fill-neutral-200"} />)}
                </div>
              </div>

              {/* Medium card */}
              <div className="absolute top-48 left-4 w-48 bg-white rounded-3xl shadow-apple p-4 animate-fade-up stagger-3">
                <div className="w-full h-28 bg-neutral-50 rounded-xl flex items-center justify-center mb-3 overflow-hidden">
                  <img src={featured[1]?.image} alt="" className="h-20 w-20 object-contain" />
                </div>
                <p className="text-xs font-semibold text-neutral-900 line-clamp-1">{featured[1]?.title.slice(0,28)}...</p>
                <p className="text-sm font-bold text-blue-600 mt-1">${featured[1]?.price.toFixed(2)}</p>
              </div>

              {/* Small card */}
              <div className="absolute bottom-20 right-12 w-44 bg-white rounded-3xl shadow-apple p-4 animate-fade-up stagger-4">
                <div className="w-full h-24 bg-neutral-50 rounded-xl flex items-center justify-center mb-3 overflow-hidden">
                  <img src={featured[2]?.image} alt="" className="h-18 w-18 object-contain" />
                </div>
                <p className="text-xs font-semibold text-neutral-900 line-clamp-1">{featured[2]?.title.slice(0,26)}...</p>
                <p className="text-sm font-bold text-blue-600 mt-1">${featured[2]?.price.toFixed(2)}</p>
              </div>

              {/* Floating badge */}
              <div className="absolute top-16 left-20 bg-emerald-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg animate-fade-up stagger-5">
                ✓ Verified Purchase
              </div>
              <div className="absolute bottom-40 left-24 bg-white rounded-2xl shadow-apple px-3 py-2 text-xs font-semibold text-neutral-700 animate-fade-up stagger-6">
                🚚 Free Delivery
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURES ──────────────────────────────────────────── */}
      <section className="py-16 bg-apple-gray" aria-label="Features">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {FEATURES.map((feat) => (
              <div key={feat.title} className="bg-white rounded-2xl p-5 shadow-apple-sm flex items-center gap-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${feat.color}`}>
                  <feat.icon size={20} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-neutral-900">{feat.title}</p>
                  <p className="text-xs text-neutral-500 mt-0.5">{feat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CATEGORIES ────────────────────────────────────────── */}
      <section className="py-20" aria-labelledby="categories-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="section-eyebrow mb-2">Browse</p>
              <h2 id="categories-heading" className="section-title-apple">Shop by Category</h2>
            </div>
            <Link href="/products" className="hidden sm:flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors focus-visible:outline-none focus-visible:underline">
              All products <ChevronRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {CATEGORIES.map((cat, i) => (
              <Link key={cat.key} href={cat.href}
                className="group relative overflow-hidden rounded-3xl aspect-square focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                aria-label={`Shop ${cat.label}`}>
                <div className={`absolute inset-0 bg-gradient-to-br ${cat.gradient} opacity-90 group-hover:opacity-100 transition-opacity duration-300`} />
                <div className="absolute inset-0 flex flex-col justify-between p-6">
                  <span className="text-5xl filter drop-shadow-sm" aria-hidden="true">{cat.emoji}</span>
                  <div>
                    <h3 className="text-xl font-bold text-white">{cat.label}</h3>
                    <p className="text-white/70 text-sm mt-0.5">{cat.desc}</p>
                    <span className="inline-flex items-center gap-1 text-white/90 text-xs font-semibold mt-3 group-hover:gap-2 transition-all">
                      Shop now <ArrowRight size={11} aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ─────────────────────────────────── */}
      <section className="py-20 bg-apple-gray" aria-labelledby="featured-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="section-eyebrow mb-2">Handpicked</p>
              <h2 id="featured-heading" className="section-title-apple">Featured Products</h2>
            </div>
            <Link href="/products" className="hidden sm:flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors focus-visible:outline-none focus-visible:underline">
              View all <ChevronRight size={14} aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {featured.map((product, i) => (
              <ProductCard key={product.id} product={product} priority={i < 4} />
            ))}
          </div>
          <div className="flex justify-center mt-12">
            <Link href="/products"
              className="inline-flex items-center gap-2 bg-white text-neutral-900 font-semibold px-8 py-4 rounded-2xl text-[15px] shadow-apple hover:shadow-apple-lg transition-all duration-300 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
              style={{ letterSpacing: "-0.01em" }}>
              View All Products <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── PROMO BANNER ──────────────────────────────────────── */}
      <section className="py-6 px-4" aria-label="Promotional offer">
        <div className="max-w-7xl mx-auto">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-apple-dark px-8 sm:px-16 py-16 text-center">
            <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full opacity-20" style={{ background: "radial-gradient(circle, #0071e3, transparent 70%)" }} />
            </div>
            <div className="relative z-10">
              <p className="text-xs font-semibold uppercase tracking-widest text-blue-400 mb-4">Limited Time</p>
              <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4" style={{ letterSpacing: "-0.03em" }}>
                20% Off Your First Order
              </h2>
              <p className="text-neutral-400 text-lg mb-8">
                Use code <span className="text-white font-mono font-bold bg-white/10 px-2 py-0.5 rounded-lg">SHOPNEXT20</span> at checkout
              </p>
              <Link href="/products"
                className="inline-flex items-center gap-2 bg-white text-neutral-900 font-bold px-8 py-4 rounded-2xl text-[15px] hover:bg-neutral-100 transition-all duration-200 shadow-xl hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-900">
                Start Shopping <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── TOP RATED ─────────────────────────────────────────── */}
      <section className="py-20" aria-labelledby="top-rated-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="section-eyebrow mb-2" style={{ color: "#ff9500" }}>⭐ Best Sellers</p>
              <h2 id="top-rated-heading" className="section-title-apple">Top Rated Products</h2>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {topRated.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ──────────────────────────────────────── */}
      <section className="py-20 bg-apple-gray" aria-labelledby="testimonials-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="section-eyebrow mb-3">Reviews</p>
            <h2 id="testimonials-heading" className="section-title-apple">Loved by Thousands</h2>
            <p className="section-subtitle-apple mt-4 mx-auto max-w-xl">Real reviews from real customers who trust ShopNext every day.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t) => (
              <figure key={t.name} className="bg-white rounded-3xl p-7 shadow-apple-sm hover:shadow-apple transition-shadow duration-300">
                <div className="flex gap-0.5 mb-5" aria-label={`${t.rating} stars`}>
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={14} className="text-amber-400 fill-amber-400" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="text-neutral-700 text-[15px] leading-relaxed mb-6" style={{ letterSpacing: "-0.01em" }}>
                  &ldquo;{t.text}&rdquo;
                </blockquote>
                <figcaption className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-sm font-bold" aria-hidden="true">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-neutral-900">{t.name}</p>
                    <p className="text-xs text-neutral-400">Verified Buyer</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA FOOTER ────────────────────────────────────────── */}
      <section className="py-20" aria-label="Call to action">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="section-title-apple mb-4">Ready to start shopping?</h2>
          <p className="section-subtitle-apple mb-10">Join 50,000+ happy customers who trust ShopNext for premium products.</p>
          <Link href="/products"
            className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-10 py-4 rounded-2xl text-[15px] hover:bg-blue-700 transition-all duration-200 shadow-lg shadow-blue-200 hover:shadow-xl hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2">
            Browse Products <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
