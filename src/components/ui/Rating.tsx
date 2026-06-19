// ============================================================
// SHOPNEXT — Rating Component (Stars)
// ============================================================

"use client";

import React, { useState } from "react";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { RatingProps } from "@/types";

const sizeMap = { sm: 12, md: 16, lg: 20 };

export function Rating({
  value,
  count,
  size = "md",
  interactive = false,
  onChange,
  className,
}: RatingProps) {
  const [hovered, setHovered] = useState<number | null>(null);
  const starSize = sizeMap[size];
  const displayValue = hovered ?? value;

  return (
    <div className={cn("flex items-center gap-1", className)} role={interactive ? "radiogroup" : undefined} aria-label={`Rating: ${value} out of 5${count ? `, ${count} reviews` : ""}`}>
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => {
          const filled = displayValue >= star;
          const half = !filled && displayValue >= star - 0.5;
          return (
            <button
              key={star}
              type={interactive ? "button" : undefined}
              role={interactive ? "radio" : undefined}
              aria-checked={interactive ? value === star : undefined}
              aria-label={interactive ? `${star} star${star !== 1 ? "s" : ""}` : undefined}
              tabIndex={interactive ? 0 : -1}
              onClick={interactive && onChange ? () => onChange(star) : undefined}
              onMouseEnter={interactive ? () => setHovered(star) : undefined}
              onMouseLeave={interactive ? () => setHovered(null) : undefined}
              className={cn(
                "transition-transform duration-100",
                interactive && "cursor-pointer hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
              )}
            >
              <Star
                size={starSize}
                className={cn(
                  "transition-colors duration-150",
                  filled || half ? "text-amber-400 fill-amber-400" : "text-neutral-200 fill-neutral-200"
                )}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>
      {count !== undefined && (
        <span className={cn("text-neutral-500 font-medium", size === "sm" ? "text-xs" : "text-sm")}>
          ({count.toLocaleString()})
        </span>
      )}
    </div>
  );
}

export default Rating;
