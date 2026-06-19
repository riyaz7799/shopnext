// ============================================================
// SHOPNEXT — ProductGrid Component
// ============================================================

import React from "react";
import { cn } from "@/lib/utils";
import { Product } from "@/types";
import { ProductCard } from "./ProductCard";
import { ProductCardSkeleton } from "@/components/ui/Skeleton";
import { PackageSearch } from "lucide-react";

interface ProductGridProps {
  products: Product[];
  loading?: boolean;
  columns?: 2 | 3 | 4;
  emptyMessage?: string;
}

const colClasses = {
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4",
};

export function ProductGrid({ products, loading = false, columns = 4, emptyMessage }: ProductGridProps) {
  if (loading) {
    return (
      <div className={cn("grid gap-5", colClasses[columns])} aria-busy="true" aria-label="Loading products">
        {Array.from({ length: columns * 2 }).map((_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (!loading && products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center" role="status">
        <div className="w-20 h-20 rounded-2xl bg-neutral-100 flex items-center justify-center mb-4">
          <PackageSearch size={36} className="text-neutral-300" aria-hidden="true" />
        </div>
        <h3 className="text-lg font-semibold text-neutral-900 mb-2">No products found</h3>
        <p className="text-sm text-neutral-500 max-w-xs">
          {emptyMessage || "Try adjusting your filters or search query to find what you're looking for."}
        </p>
      </div>
    );
  }

  return (
    <div
      className={cn("grid gap-5", colClasses[columns])}
      role="list"
      aria-label={`${products.length} product${products.length !== 1 ? "s" : ""}`}
    >
      {products.map((product, i) => (
        <div key={product.id} role="listitem">
          <ProductCard product={product} priority={i < 4} />
        </div>
      ))}
    </div>
  );
}

export default ProductGrid;
