// ============================================================
// SHOPNEXT — Products Listing Page — Apple UI (SSR)
// ============================================================

"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal, X, Grid3X3, List, ChevronDown } from "lucide-react";
import { ProductGrid } from "@/components/product/ProductGrid";
import { ProductFilter } from "@/components/product/ProductFilter";
import { ProductSort } from "@/components/product/ProductSort";
import { filterAndSortProducts, cn } from "@/lib/utils";
import { Product, ProductFilterState, SortOption, DEFAULT_FILTERS } from "@/types";

const CATEGORY_LABELS: Record<string, string> = {
  all: "All Products",
  electronics: "Electronics",
  jewelery: "Jewellery",
  "men's clothing": "Men's Clothing",
  "women's clothing": "Women's Clothing",
};

export default function ProductsPage() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category") || "all";

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<ProductFilterState>({ ...DEFAULT_FILTERS, category: categoryParam });
  const [sortBy, setSortBy] = useState<SortOption>("default");
  const [categories, setCategories] = useState<string[]>([]);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const [prods, cats] = await Promise.all([
          fetch("https://fakestoreapi.com/products").then((r) => r.json()),
          fetch("https://fakestoreapi.com/products/categories").then((r) => r.json()),
        ]);
        setProducts(prods);
        setCategories(cats);
      } finally { setLoading(false); }
    }
    load();
  }, []);

  useEffect(() => {
    setFilters((f) => ({ ...f, category: categoryParam }));
  }, [categoryParam]);

  const filtered = useMemo(
    () => filterAndSortProducts({ products, filters, sortBy }),
    [products, filters, sortBy]
  );

  const hasActiveFilters = filters.category !== "all" || filters.minPrice > 0 || filters.maxPrice < 1000 || filters.minRating > 0;
  const pageTitle = CATEGORY_LABELS[filters.category] || "All Products";

  return (
    <div className="min-h-screen bg-white">
      {/* Page Header */}
      <div className="bg-apple-gray border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-neutral-400 mb-4">
            <a href="/" className="hover:text-neutral-700 transition-colors focus-visible:outline-none focus-visible:underline">Home</a>
            <span aria-hidden="true">/</span>
            <span className="text-neutral-900 font-medium" aria-current="page">{pageTitle}</span>
          </nav>
          <h1 className="text-4xl font-bold text-neutral-900" style={{ letterSpacing: "-0.03em" }}>{pageTitle}</h1>
          <p className="text-neutral-400 mt-2 text-sm">
            {loading ? "Loading products..." : `${filtered.length} product${filtered.length !== 1 ? "s" : ""}`}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Mobile toolbar */}
        <div className="flex items-center gap-3 mb-6 lg:hidden">
          <button
            onClick={() => setMobileFilterOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-semibold text-neutral-700 bg-neutral-100 hover:bg-neutral-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <SlidersHorizontal size={14} aria-hidden="true" /> Filters
            {hasActiveFilters && <span className="w-1.5 h-1.5 rounded-full bg-blue-600" aria-label="Active filters" />}
          </button>
          <div className="flex items-center gap-1 ml-auto">
            {(["grid", "list"] as const).map((mode) => (
              <button key={mode} onClick={() => setViewMode(mode)} aria-label={`${mode} view`} aria-pressed={viewMode === mode}
                className={cn("p-2 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
                  viewMode === mode ? "bg-blue-50 text-blue-600" : "text-neutral-400 hover:bg-neutral-100")}>
                {mode === "grid" ? <Grid3X3 size={16} aria-hidden="true" /> : <List size={16} aria-hidden="true" />}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-60 shrink-0">
            <div className="sticky top-24">
              <ProductFilter filters={filters} categories={categories} onFilterChange={setFilters} onReset={() => setFilters(DEFAULT_FILTERS)} productCount={filtered.length} />
            </div>
          </aside>

          {/* Mobile Filter Drawer */}
          {mobileFilterOpen && (
            <div className="fixed inset-0 z-[300] lg:hidden">
              <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setMobileFilterOpen(false)} />
              <div className="absolute top-0 left-0 bottom-0 w-80 bg-white shadow-apple-xl overflow-y-auto">
                <div className="flex items-center justify-between p-5 border-b border-neutral-100">
                  <h2 className="font-bold text-neutral-900">Filters</h2>
                  <button onClick={() => setMobileFilterOpen(false)} aria-label="Close" className="p-2 rounded-xl hover:bg-neutral-100">
                    <X size={16} aria-hidden="true" />
                  </button>
                </div>
                <div className="p-5">
                  <ProductFilter filters={filters} categories={categories} onFilterChange={setFilters} onReset={() => setFilters(DEFAULT_FILTERS)} productCount={filtered.length} />
                </div>
                <div className="sticky bottom-0 bg-white border-t border-neutral-100 p-4">
                  <button onClick={() => setMobileFilterOpen(false)}
                    className="w-full bg-blue-600 text-white font-semibold py-3 rounded-2xl text-sm hover:bg-blue-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
                    Show {filtered.length} Products
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Products Area */}
          <div className="flex-1 min-w-0">
            {/* Sort + View toolbar */}
            <div className="flex items-center justify-between gap-4 mb-6 pb-5 border-b border-neutral-100">
              <ProductSort value={sortBy} onChange={setSortBy} totalCount={filtered.length} />
              <div className="hidden lg:flex items-center gap-1">
                {(["grid", "list"] as const).map((mode) => (
                  <button key={mode} onClick={() => setViewMode(mode)} aria-label={`${mode} view`} aria-pressed={viewMode === mode}
                    className={cn("p-2 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
                      viewMode === mode ? "bg-blue-50 text-blue-600" : "text-neutral-400 hover:bg-neutral-100")}>
                    {mode === "grid" ? <Grid3X3 size={15} aria-hidden="true" /> : <List size={15} aria-hidden="true" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Active filter chips */}
            {hasActiveFilters && (
              <div className="flex flex-wrap gap-2 mb-5" aria-label="Active filters" role="list">
                {filters.category !== "all" && (
                  <span role="listitem" className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-700 text-xs font-semibold rounded-full">
                    {CATEGORY_LABELS[filters.category] || filters.category}
                    <button onClick={() => setFilters((f) => ({ ...f, category: "all" }))} aria-label="Remove category filter" className="hover:text-blue-900">
                      <X size={11} aria-hidden="true" />
                    </button>
                  </span>
                )}
                {(filters.minPrice > 0 || filters.maxPrice < 1000) && (
                  <span role="listitem" className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-700 text-xs font-semibold rounded-full">
                    ${filters.minPrice}–${filters.maxPrice}
                    <button onClick={() => setFilters((f) => ({ ...f, minPrice: 0, maxPrice: 1000 }))} aria-label="Remove price filter" className="hover:text-blue-900">
                      <X size={11} aria-hidden="true" />
                    </button>
                  </span>
                )}
                {filters.minRating > 0 && (
                  <span role="listitem" className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-700 text-xs font-semibold rounded-full">
                    {filters.minRating}★ & above
                    <button onClick={() => setFilters((f) => ({ ...f, minRating: 0 }))} aria-label="Remove rating filter" className="hover:text-blue-900">
                      <X size={11} aria-hidden="true" />
                    </button>
                  </span>
                )}
                <button onClick={() => setFilters(DEFAULT_FILTERS)} className="text-xs text-neutral-400 hover:text-neutral-700 underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded">
                  Clear all
                </button>
              </div>
            )}

            <ProductGrid products={filtered} loading={loading} columns={viewMode === "list" ? 2 : 3} emptyMessage="No products match your filters. Try adjusting your selection." />
          </div>
        </div>
      </div>
    </div>
  );
}
