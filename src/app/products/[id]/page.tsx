// ============================================================
// SHOPNEXT — Product Detail Page — Apple UI (SSG + ISR)
// ============================================================

import React from "react";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Shield, Truck, RotateCcw, Package, Share2, Star } from "lucide-react";
import { productsAPI } from "@/lib/api";
import { generateProductMetadata, generateProductJSONLD, generateBreadcrumbJSONLD } from "@/lib/seo";
import { ProductReviews } from "@/components/product/ProductReviews";
import { ProductGrid } from "@/components/product/ProductGrid";
import { AddToCartButton } from "@/components/product/AddToCartButton";
import { WishlistButton } from "@/components/product/WishlistButton";
import { formatCurrency } from "@/lib/utils";

export const revalidate = 60;

interface PageProps { params: Promise<{ id: string }>; }

export async function generateStaticParams() {
  const ids = await productsAPI.getAllIds();
  return ids.map((id) => ({ id: String(id) }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  try {
    const product = await productsAPI.getById(Number(id));
    return generateProductMetadata(product);
  } catch { return { title: "Product Not Found" }; }
}

const CATEGORY_LABELS: Record<string, string> = {
  electronics: "Electronics", jewelery: "Jewellery",
  "men's clothing": "Men's Clothing", "women's clothing": "Women's Clothing",
};

const DELIVERY = [
  { icon: Truck, title: "Free Delivery", desc: "Orders over $100", color: "text-blue-600 bg-blue-50" },
  { icon: Shield, title: "Buyer Protection", desc: "100% guaranteed", color: "text-emerald-600 bg-emerald-50" },
  { icon: RotateCcw, title: "Easy Returns", desc: "30-day policy", color: "text-amber-600 bg-amber-50" },
  { icon: Package, title: "Authentic", desc: "100% genuine", color: "text-purple-600 bg-purple-50" },
];

export default async function ProductDetailPage({ params }: PageProps) {
  const { id } = await params;
  const productId = Number(id);
  if (isNaN(productId)) notFound();

  let product, related;
  try {
    [product, related] = await Promise.all([
      productsAPI.getById(productId),
      productsAPI.getRelated(productId, ""),
    ]);
    related = await productsAPI.getRelated(productId, product.category);
  } catch { notFound(); }
  if (!product) notFound();

  const productJSONLD = generateProductJSONLD(product);
  const breadcrumbJSONLD = generateBreadcrumbJSONLD([
    { name: "Home", url: "/" },
    { name: "Products", url: "/products" },
    { name: CATEGORY_LABELS[product.category] || product.category, url: `/products?category=${encodeURIComponent(product.category)}` },
    { name: product.title, url: `/products/${product.id}` },
  ]);

  const stockBadge = product.rating.count > 300
    ? { label: "In Stock", cls: "bg-emerald-50 text-emerald-700" }
    : product.rating.count > 100
    ? { label: "Low Stock", cls: "bg-amber-50 text-amber-700" }
    : { label: "Few Left", cls: "bg-red-50 text-red-600" };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJSONLD) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJSONLD) }} />

      <div className="min-h-screen bg-white">
        {/* Breadcrumb */}
        <div className="bg-neutral-50 border-b border-neutral-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
            <nav aria-label="Breadcrumb">
              <ol className="flex items-center gap-1.5 text-xs flex-wrap" role="list">
                {[
                  { label: "Home", href: "/" },
                  { label: "Products", href: "/products" },
                  { label: CATEGORY_LABELS[product.category] || product.category, href: `/products?category=${encodeURIComponent(product.category)}` },
                ].map((crumb) => (
                  <li key={crumb.href} role="listitem" className="flex items-center gap-1.5">
                    <Link href={crumb.href} className="text-neutral-400 hover:text-neutral-700 transition-colors focus-visible:outline-none focus-visible:underline">{crumb.label}</Link>
                    <ChevronRight size={12} className="text-neutral-300" aria-hidden="true" />
                  </li>
                ))}
                <li role="listitem" aria-current="page">
                  <span className="text-neutral-700 font-medium line-clamp-1 max-w-[200px]">{product.title}</span>
                </li>
              </ol>
            </nav>
          </div>
        </div>

        {/* Product Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

            {/* Image */}
            <div className="space-y-4">
              <div className="relative aspect-square bg-neutral-50 rounded-3xl overflow-hidden" style={{ border: "0.5px solid rgba(0,0,0,0.06)" }}>
                <Image
                  src={product.image} alt={product.title} fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain p-14" priority
                />
                {product.rating.rate >= 4.5 && (
                  <div className="absolute top-5 left-5 bg-amber-400 text-white text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                    <Star size={10} className="fill-current" aria-hidden="true" /> Top Rated
                  </div>
                )}
              </div>
              {/* Thumbnails */}
              <div className="flex gap-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="relative w-20 h-20 bg-neutral-50 rounded-2xl overflow-hidden cursor-pointer transition-all hover:shadow-apple-sm" style={{ border: i === 1 ? "2px solid #0071e3" : "0.5px solid rgba(0,0,0,0.08)" }}>
                    <Image src={product.image} alt="" fill className="object-contain p-3" sizes="80px" />
                  </div>
                ))}
              </div>
            </div>

            {/* Info */}
            <div className="flex flex-col">
              {/* Badges row */}
              <div className="flex items-center gap-2 mb-4 flex-wrap">
                <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full">
                  {CATEGORY_LABELS[product.category] || product.category}
                </span>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${stockBadge.cls}`}>
                  {stockBadge.label}
                </span>
              </div>

              {/* Title */}
              <h1 className="text-3xl sm:text-4xl font-bold text-neutral-900 leading-tight mb-5" style={{ letterSpacing: "-0.03em" }}>
                {product.title}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-3 mb-6">
                <div className="flex items-center gap-1" aria-label={`${product.rating.rate} out of 5 stars`}>
                  {[1,2,3,4,5].map((s) => (
                    <Star key={s} size={16} aria-hidden="true"
                      className={s <= Math.round(product.rating.rate) ? "text-amber-400 fill-amber-400" : "text-neutral-200 fill-neutral-200"} />
                  ))}
                </div>
                <span className="text-sm font-semibold text-neutral-900">{product.rating.rate.toFixed(1)}</span>
                <Link href="#reviews" className="text-sm text-blue-600 hover:text-blue-800 transition-colors focus-visible:outline-none focus-visible:underline">
                  {product.rating.count} reviews
                </Link>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3 mb-6 pb-6 border-b border-neutral-100">
                <span className="text-5xl font-bold text-neutral-900" style={{ letterSpacing: "-0.04em" }}>
                  {formatCurrency(product.price)}
                </span>
                <span className="text-xl text-neutral-300 line-through">{formatCurrency(product.price * 1.2)}</span>
                <span className="text-sm font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">Save 17%</span>
              </div>

              {/* Description */}
              <div className="mb-6">
                <h2 className="text-sm font-semibold text-neutral-900 mb-2">About this item</h2>
                <p className="text-sm text-neutral-500 leading-relaxed">{product.description}</p>
              </div>

              {/* SKU */}
              <p className="text-xs text-neutral-300 mb-6">SKU: SNX-{product.id.toString().padStart(6, "0")}</p>

              {/* CTA Buttons */}
              <div className="flex gap-3 mb-6">
                <AddToCartButton product={product} />
                <WishlistButton product={product} />
                <button aria-label="Share" className="w-12 h-12 rounded-2xl flex items-center justify-center text-neutral-400 hover:text-neutral-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" style={{ border: "0.5px solid rgba(0,0,0,0.1)" }}>
                  <Share2 size={16} aria-hidden="true" />
                </button>
              </div>

              {/* Delivery Features */}
              <div className="grid grid-cols-2 gap-2.5">
                {DELIVERY.map((feat) => (
                  <div key={feat.title} className="flex items-center gap-2.5 bg-neutral-50 rounded-2xl px-3.5 py-3">
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${feat.color}`}>
                      <feat.icon size={15} aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-neutral-900">{feat.title}</p>
                      <p className="text-[11px] text-neutral-400">{feat.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Reviews */}
          <div id="reviews" className="mt-20 pt-10 border-t border-neutral-100" tabIndex={-1}>
            <ProductReviews productId={product.id} rating={product.rating} />
          </div>

          {/* Related */}
          {related && related.length > 0 && (
            <section className="mt-20 pt-10 border-t border-neutral-100" aria-labelledby="related-heading">
              <div className="flex items-center justify-between mb-10">
                <h2 id="related-heading" className="text-3xl font-bold text-neutral-900" style={{ letterSpacing: "-0.03em" }}>
                  You Might Also Like
                </h2>
                <Link href={`/products?category=${encodeURIComponent(product.category)}`}
                  className="text-sm font-medium text-blue-600 hover:text-blue-800 flex items-center gap-1 transition-colors focus-visible:outline-none focus-visible:underline">
                  View all <ChevronRight size={14} aria-hidden="true" />
                </Link>
              </div>
              <ProductGrid products={related} columns={4} />
            </section>
          )}
        </div>
      </div>
    </>
  );
}
