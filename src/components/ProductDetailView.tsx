"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Ruler, ShieldCheck, ShoppingBag } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "@/context/CartContext";
import {
  CATEGORY_LABELS,
  COLOR_PALETTE,
  formatARS,
  stockKey,
} from "@/lib/constants";
import { trackEvent } from "@/lib/track";
import type { ColorKey, Product, ProductCut, SizeKey } from "@/types";

interface ProductDetailViewProps {
  product: Product;
}

const IMAGE_ROLE_LABELS: Record<string, string> = {
  frente: "Frente",
  espalda: "Espalda",
  detalle: "Detalle",
};

export function ProductDetailView({ product }: ProductDetailViewProps) {
  const { addItem } = useCart();

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedCut, setSelectedCut] = useState<ProductCut>(
    product.cuts[0] || "Oversize"
  );
  const [selectedColor, setSelectedColor] = useState<ColorKey>(
    product.colors[0] || "negro"
  );
  const [selectedSize, setSelectedSize] = useState<SizeKey>(
    product.sizes[Math.min(1, product.sizes.length - 1)] || product.sizes[0]
  );
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    trackEvent({
      event_type: "product_view",
      product_id: product.id,
      product_name: product.name,
      category: product.category,
      metadata: {
        cut: product.cuts[0] || null,
        price: product.price,
      },
    });
  }, [product.id, product.name, product.category, product.cuts, product.price]);

  const images =
    product.images.length > 0
      ? product.images
      : [{ url: "/images/oversize-front.jpg", label: "frente" as const }];

  const currentStock =
    product.stock?.[stockKey(selectedColor, selectedSize)] ?? 5;
  const isSoldOut = product.status === "sold_out" || currentStock <= 0;

  const handleAddToCart = () => {
    if (isSoldOut) return;
    addItem({
      product_id: product.id,
      slug: product.slug,
      name: product.name,
      category: product.category,
      cut: selectedCut,
      color: selectedColor,
      size: selectedSize,
      unit_price: product.price,
      quantity: 1,
      image_url: images[0].url,
    });
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  return (
    <div className="mx-auto max-w-[1440px] px-5 pt-24 pb-20 md:px-10 md:pt-28 md:pb-28">
      {/* Breadcrumb */}
      <Link
        href="/#catalogo"
        className="mb-8 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#4A4A4A] hover:text-[#111111] transition-colors"
      >
        <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
        Volver al catálogo
      </Link>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
        {/* Left: Editorial Photo Gallery */}
        <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
          {/* Thumbnails */}
          <div className="flex sm:flex-col gap-3 overflow-x-auto sm:overflow-visible sm:w-24 shrink-0">
            {images.map((img, idx) => {
              const active = idx === activeImageIdx;
              return (
                <button
                  key={`${img.url}-${idx}`}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  className={`group relative aspect-[3/4] w-20 sm:w-full shrink-0 overflow-hidden bg-[#EAE8E3] transition-all ${
                    active
                      ? "ring-1 ring-[#111111] ring-offset-2"
                      : "opacity-65 hover:opacity-100"
                  }`}
                >
                  <img
                    src={img.url}
                    alt={img.alt || product.name}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute bottom-1 left-1 bg-white/90 px-1.5 py-0.5 text-[8px] font-semibold uppercase tracking-[0.14em] text-[#111111]">
                    {IMAGE_ROLE_LABELS[img.label] || img.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Main Image */}
          <div className="relative flex-1 aspect-[3/4] overflow-hidden bg-[#EAE8E3]">
            <AnimatePresence mode="wait">
              <motion.img
                key={images[activeImageIdx]?.url}
                src={images[activeImageIdx]?.url}
                alt={images[activeImageIdx]?.alt || product.name}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full object-cover"
              />
            </AnimatePresence>
            <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#111111]">
              {IMAGE_ROLE_LABELS[images[activeImageIdx]?.label] || "Vista"}
            </div>
          </div>
        </div>

        {/* Right: Product Info & Selectors */}
        <div className="lg:col-span-5 flex flex-col">
          <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#4A4A4A]">
            {CATEGORY_LABELS[product.category]}
          </p>

          <div className="mt-2 flex items-baseline justify-between gap-4">
            <h1 className="font-display text-3xl sm:text-4xl font-black uppercase tracking-[-0.03em] text-[#111111]">
              {product.name}
            </h1>
            <p className="font-display text-xl sm:text-2xl font-semibold text-[#111111] tabular-nums">
              {formatARS(product.price)}
            </p>
          </div>

          <p className="mt-5 text-sm font-light leading-relaxed text-[#4A4A4A]">
            {product.description}
          </p>

          {/* Cut Selector */}
          <div className="mt-8">
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#4A4A4A]">
              Corte · <span className="text-[#111111]">{selectedCut}</span>
            </p>
            <div className="flex flex-wrap gap-2.5">
              {product.cuts.map((cut) => {
                const active = selectedCut === cut;
                return (
                  <button
                    key={cut}
                    type="button"
                    onClick={() => setSelectedCut(cut)}
                    className={`border px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors ${
                      active
                        ? "border-[#111111] bg-[#111111] text-white"
                        : "border-[#D6D4CE] bg-white text-[#111111] hover:border-[#111111]"
                    }`}
                  >
                    {cut}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Color Selector with Real Swatches */}
          <div className="mt-7">
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#4A4A4A]">
              Color ·{" "}
              <span className="text-[#111111]">
                {COLOR_PALETTE[selectedColor]?.label || selectedColor}
              </span>
            </p>
            <div className="flex flex-wrap items-center gap-3">
              {product.colors.map((colorKey) => {
                const swatch = COLOR_PALETTE[colorKey];
                const active = selectedColor === colorKey;
                return (
                  <button
                    key={colorKey}
                    type="button"
                    onClick={() => setSelectedColor(colorKey)}
                    title={swatch?.label || colorKey}
                    className={`relative flex h-9 w-9 items-center justify-center rounded-full transition-all ${
                      active
                        ? "ring-2 ring-[#111111] ring-offset-2"
                        : "hover:scale-105"
                    }`}
                  >
                    <span
                      style={{ backgroundColor: swatch?.hex || "#111111" }}
                      className={`h-7 w-7 rounded-full ${
                        swatch?.border
                          ? "border border-[#D6D4CE]"
                          : "border border-black/10"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size Selector */}
          <div className="mt-7">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#4A4A4A]">
                Talle · <span className="text-[#111111]">{selectedSize}</span>
              </p>
              <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.16em] text-[#4A4A4A]">
                <Ruler className="h-3 w-3" strokeWidth={1.4} />
                {isSoldOut
                  ? "Sin stock en esta combinación"
                  : `${currentStock} disponibles`}
              </span>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {product.sizes.map((sz) => {
                const active = selectedSize === sz;
                const qty = product.stock?.[stockKey(selectedColor, sz)] ?? 5;
                return (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSelectedSize(sz)}
                    className={`relative border py-3 text-xs font-medium transition-colors ${
                      active
                        ? "border-[#111111] bg-[#111111] text-white"
                        : qty <= 0
                        ? "border-[#EAE8E3] bg-[#F5F3EE] text-[#4A4A4A]/50 line-through"
                        : "border-[#D6D4CE] bg-white text-[#111111] hover:border-[#111111]"
                    }`}
                  >
                    {sz}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Add to Cart CTA */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.98 }}
            disabled={isSoldOut}
            onClick={handleAddToCart}
            className="mt-9 flex w-full items-center justify-center gap-2.5 bg-[#111111] px-8 py-4.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-white transition-colors hover:bg-[#223D30] disabled:bg-[#D6D4CE] disabled:text-[#4A4A4A] disabled:cursor-not-allowed"
          >
            {addedFeedback ? (
              <>
                <Check className="h-4 w-4" strokeWidth={1.8} />
                Agregado a tu bolsa
              </>
            ) : isSoldOut ? (
              "Combinación agotada"
            ) : (
              <>
                <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
                Agregar al carrito
              </>
            )}
          </motion.button>

          {/* Fabric & Care Details */}
          <div className="mt-10 border-t border-[#EAE8E3] pt-7 space-y-4">
            <div>
              <h3 className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#111111]">
                Composición & Confección
              </h3>
              <p className="mt-2 text-xs font-light leading-relaxed text-[#4A4A4A]">
                {product.fabric_details}
              </p>
            </div>

            <div className="flex items-start gap-2.5 bg-[#F5F3EE] p-4 text-xs font-light text-[#4A4A4A]">
              <ShieldCheck
                className="h-4 w-4 shrink-0 text-[#223D30] mt-0.5"
                strokeWidth={1.5}
              />
              <span>
                Checkout directo por WhatsApp con atención personalizada para
                coordinar envío a todo el país o retiro.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
