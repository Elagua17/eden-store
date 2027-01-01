"use client";

import React from "react";
import { Calendar } from "lucide-react";
import type { DateRangeKey, ProductCategory } from "@/types";

interface GlobalFilterBarProps {
  range: DateRangeKey;
  onRangeChange: (range: DateRangeKey) => void;
  customFrom: string;
  customTo: string;
  onCustomFromChange: (val: string) => void;
  onCustomToChange: (val: string) => void;
  category: "all" | ProductCategory;
  onCategoryChange: (cat: "all" | ProductCategory) => void;
}

const PERIOD_OPTIONS: { key: DateRangeKey; label: string }[] = [
  { key: "today", label: "Hoy" },
  { key: "7d", label: "7 días" },
  { key: "30d", label: "30 días" },
  { key: "this_month", label: "Este mes" },
  { key: "all", label: "Histórico" },
  { key: "custom", label: "Personalizado" },
];

const CATEGORY_OPTIONS: { key: "all" | ProductCategory; label: string }[] = [
  { key: "all", label: "Todas" },
  { key: "top-crop", label: "Top Crop" },
  { key: "oversize-clasico", label: "Oversize & Clásico" },
];

export function GlobalFilterBar({
  range,
  onRangeChange,
  customFrom,
  customTo,
  onCustomFromChange,
  onCustomToChange,
  category,
  onCategoryChange,
}: GlobalFilterBarProps) {
  return (
    <div className="sticky top-16 z-20 -mx-5 border-b border-[#EAE8E3] bg-[#F5F3EE]/95 px-5 py-4 backdrop-blur-md md:-mx-10 md:px-10">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        {/* Period Selector */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1.5 hidden sm:inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#4A4A4A]">
            <Calendar className="h-3.5 w-3.5" strokeWidth={1.4} />
            Período
          </span>
          {PERIOD_OPTIONS.map((opt) => {
            const active = range === opt.key;
            return (
              <button
                key={opt.key}
                type="button"
                onClick={() => onRangeChange(opt.key)}
                className={`px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] transition-colors ${
                  active
                    ? "bg-[#111111] text-white"
                    : "bg-white text-[#4A4A4A] border border-[#EAE8E3] hover:border-[#111111] hover:text-[#111111]"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#4A4A4A]">
            Categoría
          </span>
          {CATEGORY_OPTIONS.map((opt) => {
            const active = category === opt.key;
            return (
              <button
                key={opt.key}
                type="button"
                onClick={() => onCategoryChange(opt.key)}
                className={`px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] transition-colors ${
                  active
                    ? "bg-[#223D30] text-white"
                    : "bg-white text-[#4A4A4A] border border-[#EAE8E3] hover:border-[#111111] hover:text-[#111111]"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Custom Date Inputs (Progressive Disclosure) */}
      {range === "custom" && (
        <div className="mt-3 flex flex-wrap items-center gap-3 border-t border-[#EAE8E3] pt-3">
          <label className="flex items-center gap-2 text-[11px] text-[#4A4A4A]">
            <span className="uppercase tracking-[0.16em]">Desde</span>
            <input
              type="date"
              value={customFrom}
              onChange={(e) => onCustomFromChange(e.target.value)}
              className="border border-[#D6D4CE] bg-white px-2.5 py-1 text-xs text-[#111111] focus:border-[#111111] focus:outline-none"
            />
          </label>
          <label className="flex items-center gap-2 text-[11px] text-[#4A4A4A]">
            <span className="uppercase tracking-[0.16em]">Hasta</span>
            <input
              type="date"
              value={customTo}
              onChange={(e) => onCustomToChange(e.target.value)}
              className="border border-[#D6D4CE] bg-white px-2.5 py-1 text-xs text-[#111111] focus:border-[#111111] focus:outline-none"
            />
          </label>
        </div>
      )}
    </div>
  );
}
