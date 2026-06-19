// ============================================================
// SHOPNEXT — ProductSort Component
// ============================================================

"use client";

import React from "react";
import { ArrowUpDown } from "lucide-react";
import { SortOption, SORT_OPTIONS } from "@/types";

interface ProductSortProps {
  value: SortOption;
  onChange: (value: SortOption) => void;
  totalCount: number;
}

export function ProductSort({ value, onChange, totalCount }: ProductSortProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <p className="text-sm text-neutral-500">
        Showing <span className="font-semibold text-neutral-900">{totalCount}</span> product{totalCount !== 1 ? "s" : ""}
      </p>
      <div className="flex items-center gap-2">
        <ArrowUpDown size={14} className="text-neutral-400 shrink-0" aria-hidden="true" />
        <label htmlFor="sort-select" className="text-sm text-neutral-500 whitespace-nowrap">Sort by:</label>
        <select
          id="sort-select"
          value={value}
          onChange={(e) => onChange(e.target.value as SortOption)}
          aria-label="Sort products"
          className="h-9 pl-3 pr-8 rounded-xl border border-neutral-200 bg-white text-sm text-neutral-700 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent appearance-none cursor-pointer"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default ProductSort;
