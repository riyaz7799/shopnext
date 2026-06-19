import React from "react";
import { cn } from "@/lib/utils";

interface SkeletonProps { className?: string; }

export function Skeleton({ className }: SkeletonProps) {
  return <div className={cn("skeleton animate-shimmer", className)} aria-hidden="true" />;
}

export function ProductCardSkeleton() {
  return (
    <div className="bg-white rounded-3xl overflow-hidden" style={{ border: "0.5px solid rgba(0,0,0,0.06)" }} aria-hidden="true">
      <Skeleton className="w-full aspect-square rounded-none" />
      <div className="p-4 space-y-2.5">
        <Skeleton className="w-1/3 h-3 rounded-full" />
        <Skeleton className="w-full h-4 rounded-full" />
        <Skeleton className="w-3/4 h-4 rounded-full" />
        <div className="flex justify-between items-center pt-1">
          <Skeleton className="w-16 h-5 rounded-full" />
          <Skeleton className="w-16 h-8 rounded-xl" />
        </div>
      </div>
    </div>
  );
}

export function ProductDetailSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12" aria-hidden="true">
      <Skeleton className="w-full aspect-square rounded-3xl" />
      <div className="space-y-4">
        <Skeleton className="w-1/4 h-4 rounded-full" />
        <Skeleton className="w-full h-9 rounded-2xl" />
        <Skeleton className="w-2/3 h-9 rounded-2xl" />
        <Skeleton className="w-1/4 h-12 rounded-2xl" />
        <div className="space-y-2 pt-2">
          <Skeleton className="w-full h-4 rounded-full" />
          <Skeleton className="w-full h-4 rounded-full" />
          <Skeleton className="w-2/3 h-4 rounded-full" />
        </div>
        <div className="flex gap-3 pt-2">
          <Skeleton className="flex-1 h-12 rounded-2xl" />
          <Skeleton className="w-12 h-12 rounded-2xl" />
        </div>
      </div>
    </div>
  );
}

export default Skeleton;
