"use client";

import React, { useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowUpDown,
  ChevronRight,
  Download,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { CATEGORY_SHORT_LABELS, formatARS } from "@/lib/constants";
import { exportToCsv } from "@/lib/csv";
import type { ProductMetricRow } from "@/components/admin/analytics/types";

interface ProductsTabProps {
  products: ProductMetricRow[];
}

type SortKey =
  | "views"
  | "addToCart"
  | "whatsappOrders"
  | "confirmedOrders"
  | "conversionRate"
  | "revenue";

export function ProductsTab({ products }: ProductsTabProps) {
  const [sortBy, setSortBy] = useState<SortKey>("views");
  const [sortDir, setSortDir] = useState<"desc" | "asc">("desc");
  const [selected, setSelected] = useState<ProductMetricRow | null>(null);

  const sorted = useMemo(() => {
    return [...products].sort((a, b) => {
      const diff = a[sortBy] - b[sortBy];
      return sortDir === "desc" ? -diff : diff;
    });
  }, [products, sortBy, sortDir]);

  const toggleSort = (key: SortKey) => {
    if (sortBy === key) {
      setSortDir((d) => (d === "desc" ? "asc" : "desc"));
    } else {
      setSortBy(key);
      setSortDir("desc");
    }
  };

  const handleExport = () => {
    exportToCsv(
      "eden-rendimiento-por-prenda.csv",
      [
        "Prenda",
        "Categoría",
        "Precio ARS",
        "Vistas",
        "Al carrito",
        "Pedidos WSP",
        "Ventas confirmadas",
        "Conversión %",
        "Ingresos ARS",
      ],
      sorted.map((p) => [
        p.name,
        CATEGORY_SHORT_LABELS[p.category],
        p.price,
        p.views,
        p.addToCart,
        p.whatsappOrders,
        p.confirmedOrders,
        `${p.conversionRate}%`,
        p.revenue,
      ])
    );
  };

  return (
    <div className="space-y-4">
      <div className="border border-[#EAE8E3] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EAE8E3] px-6 py-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#4A4A4A]">
              Rendimiento por catálogo
            </p>
            <h3 className="mt-0.5 font-display text-sm font-bold uppercase tracking-[0.06em] text-[#111111]">
              Hacé clic en una prenda para ver su desglose de talle, color y corte
            </h3>
          </div>

          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 border border-[#D6D4CE] bg-white px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#4A4A4A] hover:border-[#111111] hover:text-[#111111] transition-colors"
          >
            <Download className="h-3.5 w-3.5" strokeWidth={1.5} />
            Exportar CSV
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[#EAE8E3] bg-[#F5F3EE] text-[10px] font-semibold uppercase tracking-[0.16em] text-[#4A4A4A]">
              <tr>
                <th className="px-5 py-3.5">Prenda</th>
                <SortableTh
                  label="Vistas"
                  active={sortBy === "views"}
                  onClick={() => toggleSort("views")}
                />
                <SortableTh
                  label="Al carrito"
                  active={sortBy === "addToCart"}
                  onClick={() => toggleSort("addToCart")}
                />
                <SortableTh
                  label="Pedidos WSP"
                  active={sortBy === "whatsappOrders"}
                  onClick={() => toggleSort("whatsappOrders")}
                />
                <SortableTh
                  label="Confirmadas"
                  active={sortBy === "confirmedOrders"}
                  onClick={() => toggleSort("confirmedOrders")}
                />
                <SortableTh
                  label="Conversión"
                  active={sortBy === "conversionRate"}
                  onClick={() => toggleSort("conversionRate")}
                />
                <SortableTh
                  label="Ingresos"
                  active={sortBy === "revenue"}
                  onClick={() => toggleSort("revenue")}
                />
                <th className="px-4 py-3.5" />
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAE8E3]">
              {sorted.map((prod) => (
                <tr
                  key={prod.id}
                  onClick={() => setSelected(prod)}
                  className="cursor-pointer transition-colors hover:bg-[#F5F3EE]/70"
                >
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="h-11 w-8 shrink-0 overflow-hidden bg-[#EAE8E3]">
                        <img
                          src={prod.image_url}
                          alt={prod.name}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-display font-bold uppercase tracking-[0.06em] text-[#111111]">
                            {prod.name}
                          </span>
                          {prod.opportunityAlert && (
                            <span
                              title="Oportunidad de conversión"
                              className="inline-flex items-center gap-1 bg-[#C99A49]/15 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#8A6520]"
                            >
                              Revisar
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-[#4A4A4A]">
                          {CATEGORY_SHORT_LABELS[prod.category]} ·{" "}
                          {formatARS(prod.price)}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 tabular-nums font-medium text-[#111111]">
                    {prod.views}
                  </td>
                  <td className="px-5 py-3.5 tabular-nums text-[#4A4A4A]">
                    {prod.addToCart}
                  </td>
                  <td className="px-5 py-3.5 tabular-nums text-[#4A4A4A]">
                    {prod.whatsappOrders}
                  </td>
                  <td className="px-5 py-3.5 tabular-nums font-medium text-[#223D30]">
                    {prod.confirmedOrders}
                  </td>
                  <td className="px-5 py-3.5 tabular-nums text-[#4A4A4A]">
                    {prod.conversionRate}%
                  </td>
                  <td className="px-5 py-3.5 tabular-nums font-semibold text-[#111111] whitespace-nowrap">
                    {formatARS(prod.revenue)}
                  </td>
                  <td className="px-4 py-3.5 text-right text-[#4A4A4A]">
                    <ChevronRight className="inline h-4 w-4" strokeWidth={1.4} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Drill-Down Side Drawer */}
      <AnimatePresence>
        {selected && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="fixed inset-0 z-50 bg-[#111111]/35 backdrop-blur-[1px]"
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              className="fixed top-0 right-0 bottom-0 z-50 flex w-full max-w-lg flex-col bg-white shadow-2xl"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between border-b border-[#EAE8E3] px-6 py-5">
                <div className="flex items-center gap-3.5">
                  <div className="h-12 w-9 overflow-hidden bg-[#EAE8E3]">
                    <img
                      src={selected.image_url}
                      alt={selected.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#4A4A4A]">
                      {CATEGORY_SHORT_LABELS[selected.category]}
                    </p>
                    <h3 className="font-display text-lg font-black uppercase tracking-[0.04em] text-[#111111]">
                      {selected.name}
                    </h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="p-1.5 text-[#4A4A4A] hover:text-[#111111]"
                  aria-label="Cerrar detalle"
                >
                  <X className="h-5 w-5" strokeWidth={1.4} />
                </button>
              </div>

              {/* Drawer Content */}
              <div className="flex-1 overflow-y-auto px-6 py-6 space-y-7">
                {/* Opportunity Alert */}
                {selected.opportunityAlert && selected.opportunityReason && (
                  <div className="flex items-start gap-3 border border-[#C99A49]/40 bg-[#C99A49]/10 p-4 text-xs text-[#4A4A4A]">
                    <AlertCircle
                      className="h-4 w-4 shrink-0 text-[#C99A49] mt-0.5"
                      strokeWidth={1.6}
                    />
                    <div>
                      <p className="font-semibold uppercase tracking-[0.14em] text-[10px] text-[#8A6520]">
                        Oportunidad de conversión
                      </p>
                      <p className="mt-1 leading-relaxed">
                        {selected.opportunityReason}
                      </p>
                    </div>
                  </div>
                )}

                {/* Quick Summary Row */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="border border-[#EAE8E3] bg-[#F5F3EE]/60 p-3.5">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#4A4A4A]">
                      Vistas
                    </p>
                    <p className="mt-1 font-display text-xl font-black text-[#111111] tabular-nums">
                      {selected.views}
                    </p>
                  </div>
                  <div className="border border-[#EAE8E3] bg-[#F5F3EE]/60 p-3.5">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#4A4A4A]">
                      Carrito
                    </p>
                    <p className="mt-1 font-display text-xl font-black text-[#111111] tabular-nums">
                      {selected.addToCart}
                    </p>
                  </div>
                  <div className="border border-[#EAE8E3] bg-[#F5F3EE]/60 p-3.5">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#4A4A4A]">
                      Ingresos
                    </p>
                    <p className="mt-1 font-display text-base font-black text-[#223D30] tabular-nums">
                      {formatARS(selected.revenue)}
                    </p>
                  </div>
                </div>

                {/* Size Breakdown */}
                <div>
                  <h4 className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#4A4A4A] mb-3">
                    Distribución por Talle (Carrito + Pedidos)
                  </h4>
                  <div className="space-y-2.5">
                    {selected.breakdown.bySize.map((row) => {
                      const total = row.cart + row.orders;
                      const maxVal = Math.max(
                        1,
                        ...selected.breakdown.bySize.map((s) => s.cart + s.orders)
                      );
                      const pct = Math.round((total / maxVal) * 100);
                      return (
                        <div key={row.size} className="space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-semibold text-[#111111]">
                              Talle {row.size}
                            </span>
                            <span className="text-[11px] text-[#4A4A4A] tabular-nums">
                              {row.cart} carrito · {row.orders} pedidos
                            </span>
                          </div>
                          <div className="h-2 w-full bg-[#F5F3EE]">
                            <div
                              style={{ width: `${pct}%` }}
                              className="h-full bg-[#111111] transition-all duration-300"
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Color Breakdown */}
                <div className="border-t border-[#EAE8E3] pt-6">
                  <h4 className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#4A4A4A] mb-3">
                    Distribución por Color
                  </h4>
                  <div className="space-y-2.5">
                    {selected.breakdown.byColor.map((row) => {
                      const total = row.cart + row.orders;
                      const maxVal = Math.max(
                        1,
                        ...selected.breakdown.byColor.map((c) => c.cart + c.orders)
                      );
                      const pct = Math.round((total / maxVal) * 100);
                      return (
                        <div key={row.color} className="space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="inline-flex items-center gap-2 font-medium text-[#111111]">
                              <span
                                style={{ backgroundColor: row.hex }}
                                className="h-3 w-3 rounded-full ring-1 ring-[#D6D4CE]"
                              />
                              {row.label}
                            </span>
                            <span className="text-[11px] text-[#4A4A4A] tabular-nums">
                              {row.cart} carrito · {row.orders} pedidos
                            </span>
                          </div>
                          <div className="h-2 w-full bg-[#F5F3EE]">
                            <div
                              style={{ width: `${pct}%` }}
                              className="h-full bg-[#223D30] transition-all duration-300"
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Cut Preference */}
                <div className="border-t border-[#EAE8E3] pt-6">
                  <h4 className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#4A4A4A] mb-3">
                    Preferencia de Corte
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    {selected.breakdown.byCut.map((row) => {
                      const sumAll = Math.max(
                        1,
                        selected.breakdown.byCut.reduce(
                          (acc, c) => acc + c.cart + c.orders,
                          0
                        )
                      );
                      const share = Math.round(
                        ((row.cart + row.orders) / sumAll) * 100
                      );
                      return (
                        <div
                          key={row.cut}
                          className="border border-[#EAE8E3] p-4 bg-[#F5F3EE]/50"
                        >
                          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#4A4A4A]">
                            {row.cut}
                          </p>
                          <p className="mt-1.5 font-display text-2xl font-black text-[#111111] tabular-nums">
                            {share}%
                          </p>
                          <p className="mt-1 text-[11px] text-[#4A4A4A] tabular-nums">
                            {row.cart} carrito · {row.orders} pedidos
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

function SortableTh({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <th className="px-5 py-3.5">
      <button
        type="button"
        onClick={onClick}
        className={`inline-flex items-center gap-1 uppercase tracking-[0.16em] transition-colors ${
          active ? "text-[#111111]" : "text-[#4A4A4A] hover:text-[#111111]"
        }`}
      >
        {label}
        <ArrowUpDown className="h-3 w-3" strokeWidth={1.5} />
      </button>
    </th>
  );
}
