"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  CATEGORY_SHORT_LABELS,
  COLOR_PALETTE,
  formatARS,
} from "@/lib/constants";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const [hovered, setHovered] = useState(false);

  const frontImage =
    product.images.find((img) => img.label === "frente")?.url ||
    product.images[0]?.url ||
    "/images/oversize-front.jpg";

  const backImage =
    product.images.find((img) => img.label === "espalda")?.url ||
    product.images[1]?.url ||
    frontImage;

  const isSoldOut = product.status === "sold_out";

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.55,
        delay: Math.min((index % 4) * 0.06, 0.24),
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group flex flex-col"
    >
      <Link href={`/producto/${product.slug}`} className="block">
        {/* Borderless Lookbook Image Frame */}
        <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#EAE8E3]">
          {/* Front Image */}
          <img
            src={frontImage}
            alt={product.name}
            loading="lazy"
            className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${
              hovered && backImage !== frontImage
                ? "opacity-0 scale-[1.03]"
                : "opacity-100 scale-100"
            }`}
          />

          {/* Back / Detail Hover Image */}
          {backImage !== frontImage && (
            <img
              src={backImage}
              alt={`${product.name} vista alternativa`}
              loading="lazy"
              className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${
                hovered ? "opacity-100 scale-[1.03]" : "opacity-0 scale-100"
              }`}
            />
          )}

          {/* Subtle Editorial Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {isSoldOut && (
              <span className="bg-[#111111] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-white">
                Agotado
              </span>
            )}
            {!isSoldOut && product.featured && (
              <span className="bg-[#223D30] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#F5F3EE]">
                Destacado
              </span>
            )}
          </div>

          {/* Hover hint */}
          <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
            <span className="bg-white/90 backdrop-blur-sm px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.18em] text-[#111111]">
              Ver prenda
            </span>
            <span className="bg-white/90 backdrop-blur-sm px-2 py-1 text-[9px] uppercase tracking-[0.14em] text-[#4A4A4A]">
              {product.sizes[0]} – {product.sizes[product.sizes.length - 1]}
            </span>
          </div>
        </div>

        {/* Clean Metadata */}
        <div className="pt-3.5 flex flex-col gap-1.5">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.06em] text-[#111111] group-hover:opacity-70 transition-opacity">
              {product.name}
            </h3>
            <span className="text-xs font-medium text-[#111111] tabular-nums">
              {formatARS(product.price)}
            </span>
          </div>

          <div className="flex items-center justify-between gap-2">
            <p className="text-[11px] font-light text-[#4A4A4A]">
              {CATEGORY_SHORT_LABELS[product.category]}
            </p>

            {/* Real Color Swatches */}
            <div className="flex items-center gap-1">
              {product.colors.slice(0, 6).map((colorKey) => {
                const swatch = COLOR_PALETTE[colorKey];
                if (!swatch) return null;
                return (
                  <span
                    key={colorKey}
                    title={swatch.label}
                    style={{ backgroundColor: swatch.hex }}
                    className={`h-2.5 w-2.5 rounded-full ${
                      swatch.border
                        ? "ring-1 ring-[#D6D4CE]"
                        : "ring-1 ring-black/5"
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="flex flex-col">
      <div className="aspect-[3/4] w-full skeleton-shimmer" />
      <div className="pt-3.5 flex flex-col gap-2">
        <div className="flex justify-between">
          <div className="h-3.5 w-24 skeleton-shimmer" />
          <div className="h-3.5 w-16 skeleton-shimmer" />
        </div>
        <div className="h-3 w-28 skeleton-shimmer" />
      </div>
    </div>
  );
}
