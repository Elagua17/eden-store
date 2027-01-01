import React from "react";
import { ProductCardSkeleton } from "@/components/ProductCard";

export default function Loading() {
  return (
    <div className="mx-auto max-w-[1440px] px-5 pt-28 pb-20 md:px-10">
      <div className="h-8 w-56 skeleton-shimmer mb-8" />
      <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
          <ProductCardSkeleton key={n} />
        ))}
      </div>
    </div>
  );
}
