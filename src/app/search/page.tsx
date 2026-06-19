// ============================================================
// SHOPNEXT — Search Page — Apple UI (SSR)
// ============================================================

"use client";

import React, { useEffect, useState, useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Search, X, SlidersHorizontal, TrendingUp } from "lucide-react";
import { Product, ProductFilterState, SortOption, DEFAULT_FILTERS } from "@/types";
import { filterAndSortProducts } from "@/lib/utils";
import { ProductGrid } from "@/components/product/ProductGrid";
import { ProductSort } from "@/components/product/ProductSort";
import { ProductFilter } from "@/components/product/ProductFilter";

const TRENDING = ["Wireless Headphones", "Men's Jacket", "Gold Ring", "Smart Watch", "Laptop", "Jewellery"];

export default function SearchPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const query = searchParams.get("q") || "";

  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<ProductFilterState>(DEFAULT_FILTERS);
  const [sortBy, setSortBy] = useState<SortOption>("default");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [inputValue, setInputValue] = useState(query);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const [prods, cats] = await Promise.all([
          fetch("https://fakestoreapi.com/products").then((r) => r.json()),
          fetch("https://fakestoreapi.com/products/categories").then((r) => r.json()),
        ]);
        setAllProducts(prods);
        setCategories(cats);
      } finally { setLoading(false); }
    }
    load();
  }, []);

  useEffect(() => { setInputValue(query); }, [query]);

  const results = useMemo(
    () => filterAndSortProducts({ products: allProducts, filters, sortBy, searchQuery: query }),
    [allProducts, filters, sortBy, query]
  );

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) router.push(`/search?q=${encodeURIComponent(inputValue.trim())}`);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Search Header */}
      <div className="bg-apple-gray border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <h1 className="text-4xl font-bold text-neutral-900 mb-6" style={{ letterSpacing: "-0.03em" }}>
            {query ? (
              <>Results for <span className="text-blue-600">&ldquo;{query}&rdquo;</span></>
            ) : "Search"}
          </h1>

          {/* Search Input */}
          <form onSubmit={handleSearch} role="search" className="max-w-2xl">
            <div className="relative">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none" aria-hidden="true" />
              <input
                type="search" value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Search products, categories..."
                aria-label="Search"
                className="w-full h-12 pl-11 pr-28 rounded-2xl bg-white text-neutral-900 text-sm placeholder-neutral-400 shadow-apple-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                style={{ border: "0.5px solid rgba(0,0,0,0.1)" }}
              />
              {inputValue && (
                <button type="button" onClick={() => { setInputValue(""); router.push("/search"); }}
                  aria-label="Clear" className="absolute right-20 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600">
                  <X size={15} aria-hidden="true" />
                </button>
              )}
              <button type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 h-8 px-4 bg-blue-600 text-white rounded-xl text-xs font-bold hover:bg-blue-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
                Search
              </button>
            </div>
          </form>

          {/* Trending */}
          {!query && (
            <div className="mt-5">
              <p className="text-xs font-semibold text-neutral-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                <TrendingUp size={12} aria-hidden="true" /> Trending
              </p>
              <div className="flex flex-wrap gap-2">
                {TRENDING.map((term) => (
                  <button key={term} onClick={() => router.push(`/search?q=${encodeURIComponent(term)}`)}
                    className="px-3.5 py-1.5 bg-white text-neutral-700 text-sm font-medium rounded-full shadow-apple-sm hover:shadow-apple hover:text-blue-600 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                    style={{ border: "0.5px solid rgba(0,0,0,0.08)" }}>
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}

          {!loading && query && (
            <p className="mt-4 text-sm text-neutral-400" aria-live="polite" role="status">
              <strong className="text-neutral-900">{results.length}</strong> result{results.length !== 1 ? "s" : ""} found
            </p>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Mobile Filter Toggle */}
        <div className="flex items-center justify-between mb-6 lg:hidden">
          <button onClick={() => setMobileFilterOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-neutral-100 rounded-2xl text-sm font-semibold text-neutral-700 hover:bg-neutral-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
            <SlidersHorizontal size={14} aria-hidden="true" /> Filters
          </button>
        </div>

        <div className="flex gap-8">
          {/* Desktop Filter */}
          <aside className="hidden lg:block w-60 shrink-0">
            <div className="sticky top-24">
              <ProductFilter filters={filters} categories={categories} onFilterChange={setFilters} onReset={() => setFilters(DEFAULT_FILTERS)} productCount={results.length} />
            </div>
          </aside>

          {/* Mobile Filter */}
          {mobileFilterOpen && (
            <div className="fixed inset-0 z-[300] lg:hidden">
              <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setMobileFilterOpen(false)} />
              <div className="absolute top-0 left-0 bottom-0 w-80 bg-white shadow-apple-xl overflow-y-auto">
                <div className="flex items-center justify-between p-5 border-b border-neutral-100">
                  <h2 className="font-bold text-neutral-900">Filters</h2>
                  <button onClick={() => setMobileFilterOpen(false)} aria-label="Close" className="p-2 rounded-xl hover:bg-neutral-100"><X size={16} /></button>
                </div>
                <div className="p-5">
                  <ProductFilter filters={filters} categories={categories} onFilterChange={setFilters} onReset={() => setFilters(DEFAULT_FILTERS)} productCount={results.length} />
                </div>
                <div className="sticky bottom-0 bg-white border-t border-neutral-100 p-4">
                  <button onClick={() => setMobileFilterOpen(false)}
                    className="w-full bg-blue-600 text-white font-bold py-3 rounded-2xl text-sm hover:bg-blue-700 transition-colors">
                    Show {results.length} Results
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Results */}
          <div className="flex-1 min-w-0">
            {query && (
              <div className="mb-6 pb-5 border-b border-neutral-100">
                <ProductSort value={sortBy} onChange={setSortBy} totalCount={results.length} />
              </div>
            )}

            {!loading && !query ? (
              <div className="flex flex-col items-center justify-center py-32 text-center">
                <div className="w-24 h-24 rounded-3xl bg-neutral-100 flex items-center justify-center mb-6">
                  <Search size={40} className="text-neutral-300" aria-hidden="true" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900 mb-2" style={{ letterSpacing: "-0.02em" }}>Search for anything</h2>
                <p className="text-neutral-400 text-sm max-w-xs">Type in the search bar above to find products, categories, and more.</p>
              </div>
            ) : (
              <ProductGrid products={results} loading={loading} columns={3}
                emptyMessage={`No products found for "${query}". Try a different search term.`} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
