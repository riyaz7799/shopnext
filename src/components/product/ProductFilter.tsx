// ============================================================
// SHOPNEXT — ProductFilter Component
// ============================================================

"use client";

import React, { useState } from "react";
import { SlidersHorizontal, RotateCcw, ChevronDown, ChevronUp, Star } from "lucide-react";
import { cn, formatCurrency } from "@/lib/utils";
import { ProductFilterState } from "@/types";
import { Button } from "@/components/ui/Button";

interface ProductFilterProps {
  filters: ProductFilterState;
  categories: string[];
  onFilterChange: (filters: ProductFilterState) => void;
  onReset: () => void;
  productCount: number;
}

const CATEGORY_LABELS: Record<string, string> = {
  electronics: "Electronics",
  jewelery: "Jewellery",
  "men's clothing": "Men's Clothing",
  "women's clothing": "Women's Clothing",
};

const PRICE_PRESETS = [
  { label: "Under $25", min: 0, max: 25 },
  { label: "$25 – $50", min: 25, max: 50 },
  { label: "$50 – $100", min: 50, max: 100 },
  { label: "Over $100", min: 100, max: 1000 },
];

const RATING_OPTIONS = [
  { label: "4★ & above", value: 4 },
  { label: "3★ & above", value: 3 },
  { label: "2★ & above", value: 2 },
  { label: "All Ratings", value: 0 },
];

function FilterSection({ title, children, defaultOpen = true }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-neutral-100 pb-5 mb-5 last:border-0 last:mb-0 last:pb-0">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center justify-between w-full text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-lg"
        aria-expanded={open}
      >
        <span className="text-sm font-semibold text-neutral-900 group-hover:text-indigo-600 transition-colors">{title}</span>
        {open
          ? <ChevronUp size={15} className="text-neutral-400" aria-hidden="true" />
          : <ChevronDown size={15} className="text-neutral-400" aria-hidden="true" />}
      </button>
      {open && <div className="mt-3">{children}</div>}
    </div>
  );
}

export function ProductFilter({ filters, categories, onFilterChange, onReset, productCount }: ProductFilterProps) {
  const hasActiveFilters =
    filters.category !== "all" || filters.minPrice > 0 || filters.maxPrice < 1000 || filters.minRating > 0;

  return (
    <aside aria-label="Product filters" className="w-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={16} className="text-indigo-600" aria-hidden="true" />
          <h2 className="text-sm font-semibold text-neutral-900">Filters</h2>
          {hasActiveFilters && (
            <span className="w-5 h-5 rounded-full bg-indigo-600 text-white text-[10px] font-bold flex items-center justify-center" aria-label="Filters active">
              •
            </span>
          )}
        </div>
        {hasActiveFilters && (
          <button
            onClick={onReset}
            className="flex items-center gap-1 text-xs text-indigo-600 hover:text-indigo-800 font-medium transition-colors focus-visible:outline-none focus-visible:underline"
            aria-label="Reset all filters"
          >
            <RotateCcw size={11} aria-hidden="true" />
            Reset
          </button>
        )}
      </div>

      <p className="text-xs text-neutral-400 mb-5">{productCount} product{productCount !== 1 ? "s" : ""} found</p>

      {/* Category */}
      <FilterSection title="Category">
        <fieldset>
          <legend className="sr-only">Filter by category</legend>
          <div className="space-y-2">
            <label className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="radio"
                name="category"
                value="all"
                checked={filters.category === "all"}
                onChange={() => onFilterChange({ ...filters, category: "all" })}
                className="w-4 h-4 text-indigo-600 border-neutral-300 focus:ring-indigo-500"
              />
              <span className={cn("text-sm transition-colors", filters.category === "all" ? "text-indigo-700 font-medium" : "text-neutral-600 group-hover:text-neutral-900")}>
                All Categories
              </span>
            </label>
            {categories.map((cat) => (
              <label key={cat} className="flex items-center gap-2.5 cursor-pointer group">
                <input
                  type="radio"
                  name="category"
                  value={cat}
                  checked={filters.category === cat}
                  onChange={() => onFilterChange({ ...filters, category: cat })}
                  className="w-4 h-4 text-indigo-600 border-neutral-300 focus:ring-indigo-500"
                />
                <span className={cn("text-sm transition-colors", filters.category === cat ? "text-indigo-700 font-medium" : "text-neutral-600 group-hover:text-neutral-900")}>
                  {CATEGORY_LABELS[cat] || cat}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      </FilterSection>

      {/* Price Range */}
      <FilterSection title="Price Range">
        <div className="space-y-3">
          {/* Quick presets */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Price range presets">
            {PRICE_PRESETS.map((preset) => {
              const active = filters.minPrice === preset.min && filters.maxPrice === preset.max;
              return (
                <button
                  key={preset.label}
                  onClick={() => onFilterChange({ ...filters, minPrice: preset.min, maxPrice: preset.max })}
                  aria-pressed={active}
                  className={cn(
                    "px-2.5 py-1 rounded-lg text-xs font-medium border transition-all duration-200",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500",
                    active
                      ? "bg-indigo-600 text-white border-indigo-600"
                      : "bg-white text-neutral-600 border-neutral-200 hover:border-indigo-300 hover:text-indigo-600"
                  )}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>

          {/* Custom range */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-neutral-500">Price range</span>
              <span className="text-xs font-medium text-indigo-600">
                {formatCurrency(filters.minPrice)} – {formatCurrency(filters.maxPrice)}
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={1000}
              step={10}
              value={filters.maxPrice}
              onChange={(e) => onFilterChange({ ...filters, maxPrice: Number(e.target.value) })}
              aria-label={`Maximum price: ${formatCurrency(filters.maxPrice)}`}
              className="w-full h-1.5 rounded-full appearance-none bg-neutral-200 accent-indigo-600 cursor-pointer"
            />
          </div>
        </div>
      </FilterSection>

      {/* Rating */}
      <FilterSection title="Minimum Rating">
        <fieldset>
          <legend className="sr-only">Filter by minimum rating</legend>
          <div className="space-y-2">
            {RATING_OPTIONS.map((option) => (
              <label key={option.value} className="flex items-center gap-2.5 cursor-pointer group">
                <input
                  type="radio"
                  name="rating"
                  value={option.value}
                  checked={filters.minRating === option.value}
                  onChange={() => onFilterChange({ ...filters, minRating: option.value })}
                  className="w-4 h-4 text-indigo-600 border-neutral-300 focus:ring-indigo-500"
                />
                <span className="flex items-center gap-1.5 text-sm text-neutral-600 group-hover:text-neutral-900 transition-colors">
                  {option.value > 0 && (
                    <span className="flex items-center gap-0.5" aria-hidden="true">
                      {Array.from({ length: option.value }).map((_, i) => (
                        <Star key={i} size={11} className="text-amber-400 fill-amber-400" />
                      ))}
                    </span>
                  )}
                  {option.label}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      </FilterSection>

      {/* Reset Button */}
      {hasActiveFilters && (
        <Button
          variant="outline"
          size="sm"
          fullWidth
          onClick={onReset}
          leftIcon={<RotateCcw size={13} />}
          className="mt-4"
        >
          Clear All Filters
        </Button>
      )}
    </aside>
  );
}

export default ProductFilter;
