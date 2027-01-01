"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ALL_COLORS,
  ALL_SIZES,
  CATEGORY_SHORT_LABELS,
  COLOR_PALETTE,
} from "@/lib/constants";
import { trackEvent } from "@/lib/track";
import { ProductCard } from "@/components/ProductCard";
import type { ColorKey, Product, ProductCategory, SizeKey } from "@/types";

interface CatalogSectionProps {
  products: Product[];
}

export function CatalogSection({ products }: CatalogSectionProps) {
  const [category, setCategory] = useState<"all" | ProductCategory>("all");
  const [selectedSize, setSelectedSize] = useState<SizeKey | null>(null);
  const [selectedColor, setSelectedColor] = useState<ColorKey | null>(null);
  const [search, setSearch] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  // Track debounced search queries
  useEffect(() => {
    const trimmed = search.trim();
    if (trimmed.length < 2) return;
    const timer = setTimeout(() => {
      trackEvent({
        event_type: "search_query",
        metadata: {
          query: trimmed.toLowerCase(),
          filter_type: "search",
          filter_value: trimmed.toLowerCase(),
        },
      });
    }, 650);
    return () => clearTimeout(timer);
  }, [search]);

  const handleCategorySelect = (next: "all" | ProductCategory) => {
    setCategory(next);
    if (next !== "all") {
      trackEvent({
        event_type: "search_query",
        category: next,
        metadata: {
          filter_type: "category",
          filter_value: CATEGORY_SHORT_LABELS[next],
        },
      });
    }
  };

  const handleSizeSelect = (sz: SizeKey) => {
    const next = selectedSize === sz ? null : sz;
    setSelectedSize(next);
    if (next) {
      trackEvent({
        event_type: "search_query",
        size: next,
        metadata: {
          filter_type: "size",
          filter_value: `Talle ${next}`,
        },
      });
    }
  };

  const handleColorSelect = (c: ColorKey) => {
    const next = selectedColor === c ? null : c;
    setSelectedColor(next);
    if (next) {
      trackEvent({
        event_type: "search_query",
        color: next,
        metadata: {
          filter_type: "color",
          filter_value: COLOR_PALETTE[next]?.label || next,
        },
      });
    }
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (selectedSize && !p.sizes.includes(selectedSize)) return false;
      if (selectedColor && !p.colors.includes(selectedColor)) return false;
      if (q) {
        const haystack = [
          p.name,
          p.description,
          CATEGORY_SHORT_LABELS[p.category],
          ...p.cuts,
          ...p.colors.map((c) => COLOR_PALETTE[c]?.label || c),
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [products, category, selectedSize, selectedColor, search]);

  const activeFilterCount =
    (category !== "all" ? 1 : 0) +
    (selectedSize ? 1 : 0) +
    (selectedColor ? 1 : 0) +
    (search.trim() ? 1 : 0);

  const resetFilters = () => {
    setCategory("all");
    setSelectedSize(null);
    setSelectedColor(null);
    setSearch("");
  };

  return (
    <section
      id="catalogo"
      className="mx-auto max-w-[1440px] px-5 pt-24 pb-20 md:px-10 md:pt-32 md:pb-28"
    >
      {/* Hidden anchor targets for navbar category shortcuts */}
      <div id="top-crop" className="scroll-mt-24" />
      <div id="oversize" className="scroll-mt-24" />

      {/* Section Header */}
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between border-b border-[#EAE8E3] pb-8">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#4A4A4A]">
            Catálogo · {filtered.length}{" "}
            {filtered.length === 1 ? "Prenda" : "Prendas"}
          </p>
          <h2 className="mt-2 font-display text-3xl md:text-4xl font-black uppercase tracking-[-0.03em] text-[#111111]">
            Colección Actual
          </h2>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: "all", label: "Todas" },
              { id: "top-crop", label: "Top Crop" },
              { id: "oversize-clasico", label: "Oversize & Clásico" },
            ] as const
          ).map((tab) => {
            const active = category === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleCategorySelect(tab.id)}
                className={`px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors ${
                  active
                    ? "bg-[#111111] text-white"
                    : "bg-[#F5F3EE] text-[#4A4A4A] hover:bg-[#EAE8E3] hover:text-[#111111]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Search + Filter Bar */}
      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4A4A4A]"
            strokeWidth={1.4}
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar prenda (ej. ARCA, MARANATHA, crudo...)"
            className="w-full border border-[#D6D4CE] bg-white py-2.5 pl-10 pr-9 text-xs text-[#111111] placeholder:text-[#4A4A4A]/60 focus:border-[#111111] focus:outline-none transition-colors"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4A4A4A] hover:text-[#111111]"
              aria-label="Limpiar búsqueda"
            >
              <X className="h-3.5 w-3.5" strokeWidth={1.5} />
            </button>
          )}
        </div>

        <div className="flex items-center gap-3">
          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-[11px] uppercase tracking-[0.16em] text-[#4A4A4A] underline underline-offset-4 hover:text-[#111111]"
            >
              Limpiar ({activeFilterCount})
            </button>
          )}
          <button
            type="button"
            onClick={() => setShowFilters((v) => !v)}
            className={`inline-flex items-center gap-2 border px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors ${
              showFilters
                ? "border-[#111111] bg-[#111111] text-white"
                : "border-[#D6D4CE] bg-white text-[#111111] hover:border-[#111111]"
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={1.5} />
            Filtros
          </button>
        </div>
      </div>

      {/* Expandable Size & Color Panel */}
      <AnimatePresence initial={false}>
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-5 grid grid-cols-1 gap-6 border border-[#EAE8E3] bg-[#F5F3EE]/60 p-6 md:grid-cols-2">
              {/* Sizes */}
              <div>
                <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#4A4A4A]">
                  Talle
                </p>
                <div className="flex flex-wrap gap-2">
                  {ALL_SIZES.map((sz) => {
                    const active = selectedSize === sz;
                    return (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => handleSizeSelect(sz)}
                        className={`min-w-10 border px-3 py-1.5 text-xs font-medium transition-colors ${
                          active
                            ? "border-[#111111] bg-[#111111] text-white"
                            : "border-[#D6D4CE] bg-white text-[#111111] hover:border-[#111111]"
                        }`}
                      >
                        {sz}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Colors */}
              <div>
                <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#4A4A4A]">
                  Color
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {ALL_COLORS.map((colorKey) => {
                    const info = COLOR_PALETTE[colorKey];
                    const active = selectedColor === colorKey;
                    return (
                      <button
                        key={colorKey}
                        type="button"
                        onClick={() => handleColorSelect(colorKey)}
                        className={`inline-flex items-center gap-2 border px-3 py-1.5 text-[11px] transition-colors ${
                          active
                            ? "border-[#111111] bg-[#111111] text-white"
                            : "border-[#D6D4CE] bg-white text-[#111111] hover:border-[#111111]"
                        }`}
                      >
                        <span
                          style={{ backgroundColor: info.hex }}
                          className={`h-3 w-3 rounded-full ${
                            info.border ? "ring-1 ring-[#D6D4CE]" : ""
                          }`}
                        />
                        {info.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="py-24 text-center">
          <p className="font-display text-lg font-bold uppercase tracking-[0.06em] text-[#111111]">
            Sin resultados para tu búsqueda
          </p>
          <p className="mt-2 text-xs font-light text-[#4A4A4A]">
            Probá combinando otros talles, colores o limpiando los filtros.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 bg-[#111111] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white hover:bg-[#223D30] transition-colors"
          >
            Ver todo el catálogo
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-7 lg:gap-y-12">
          {filtered.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      )}
    </section>
  );
}
