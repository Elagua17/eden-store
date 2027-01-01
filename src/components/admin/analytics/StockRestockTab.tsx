"use client";

import React from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Download } from "lucide-react";
import { exportToCsv } from "@/lib/csv";
import type { AnalyticsResponse } from "@/components/admin/analytics/types";

interface StockRestockTabProps {
  stockRestock: AnalyticsResponse["stockRestock"];
}

export function StockRestockTab({ stockRestock }: StockRestockTabProps) {
  const { bySize, byColor, byCut, demandMatrix } = stockRestock;

  const handleExportMatrix = () => {
    exportToCsv(
      "eden-matriz-reposicion-talle-color.csv",
      ["Color", ...demandMatrix.sizes],
      demandMatrix.colors.map((c) => [
        c.label,
        ...demandMatrix.sizes.map(
          (sz) => demandMatrix.cells[`${c.key}__${sz}`] || 0
        ),
      ])
    );
  };

  return (
    <div className="space-y-8">
      {/* Row 1: Max 2 charts (By Size + By Color) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* By Size */}
        <div className="border border-[#EAE8E3] bg-white p-6">
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#4A4A4A]">
            Demanda por talle
          </p>
          <h3 className="mt-1 font-display text-sm font-bold uppercase tracking-[0.06em] text-[#111111]">
            Consultados vs. Vendidos (T – XXL)
          </h3>
          <div className="mt-6 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={bySize}
                layout="vertical"
                margin={{ left: 0, right: 16 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#EAE8E3" horizontal={false} />
                <XAxis
                  type="number"
                  tick={{ fontSize: 10, fill: "#4A4A4A" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="size"
                  width={36}
                  tick={{ fontSize: 11, fill: "#111111", fontWeight: 600 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#FFFFFF",
                    border: "1px solid #D6D4CE",
                    fontSize: "12px",
                  }}
                />
                <Bar
                  dataKey="consultados"
                  name="Consultados (Carrito + WA)"
                  fill="#D6D4CE"
                  radius={[0, 2, 2, 0]}
                />
                <Bar
                  dataKey="vendidos"
                  name="Vendidos confirmados"
                  fill="#111111"
                  radius={[0, 2, 2, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* By Color */}
        <div className="border border-[#EAE8E3] bg-white p-6">
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#4A4A4A]">
            Ranking cromático
          </p>
          <h3 className="mt-1 font-display text-sm font-bold uppercase tracking-[0.06em] text-[#111111]">
            Popularidad por Color
          </h3>
          <div className="mt-6 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={byColor}
                layout="vertical"
                margin={{ left: 12, right: 16 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#EAE8E3" horizontal={false} />
                <XAxis
                  type="number"
                  tick={{ fontSize: 10, fill: "#4A4A4A" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="label"
                  width={90}
                  tick={{ fontSize: 11, fill: "#111111" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#FFFFFF",
                    border: "1px solid #D6D4CE",
                    fontSize: "12px",
                  }}
                />
                <Bar
                  dataKey="consultados"
                  name="Consultados"
                  fill="#D6D4CE"
                  radius={[0, 2, 2, 0]}
                />
                <Bar
                  dataKey="vendidos"
                  name="Vendidos"
                  fill="#223D30"
                  radius={[0, 2, 2, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Row 2: Cut & Category + Minimalist Heatmap Matrix */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Cut & Category */}
        <div className="lg:col-span-5 border border-[#EAE8E3] bg-white p-6">
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#4A4A4A]">
            Siluetas & Líneas
          </p>
          <h3 className="mt-1 font-display text-sm font-bold uppercase tracking-[0.06em] text-[#111111]">
            Oversize vs. Clásico vs. Top Crop
          </h3>
          <div className="mt-6 h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={byCut}
                layout="vertical"
                margin={{ left: 6, right: 16 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#EAE8E3" horizontal={false} />
                <XAxis
                  type="number"
                  tick={{ fontSize: 10, fill: "#4A4A4A" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="cut"
                  width={76}
                  tick={{ fontSize: 11, fill: "#111111", fontWeight: 500 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#FFFFFF",
                    border: "1px solid #D6D4CE",
                    fontSize: "12px",
                  }}
                />
                <Bar
                  dataKey="consultados"
                  name="Consultados"
                  fill="#C99A49"
                  radius={[0, 2, 2, 0]}
                />
                <Bar
                  dataKey="vendidos"
                  name="Vendidos"
                  fill="#111111"
                  radius={[0, 2, 2, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Minimalist Size x Color Demand Heatmap */}
        <div className="lg:col-span-7 border border-[#EAE8E3] bg-white p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#4A4A4A]">
                Prioridad de reposición
              </p>
              <h3 className="mt-1 font-display text-sm font-bold uppercase tracking-[0.06em] text-[#111111]">
                Matriz de Demanda (Talle × Color)
              </h3>
            </div>

            <button
              type="button"
              onClick={handleExportMatrix}
              className="inline-flex items-center gap-1.5 border border-[#D6D4CE] bg-white px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#4A4A4A] hover:border-[#111111] hover:text-[#111111] transition-colors"
            >
              <Download className="h-3.5 w-3.5" strokeWidth={1.5} />
              Exportar CSV
            </button>
          </div>

          <div className="mt-5 overflow-x-auto">
            <table className="w-full border-separate border-spacing-1 text-xs">
              <thead>
                <tr className="text-[10px] uppercase tracking-[0.16em] text-[#4A4A4A]">
                  <th className="py-1.5 pr-3 text-left font-semibold">Color</th>
                  {demandMatrix.sizes.map((sz) => (
                    <th key={sz} className="py-1.5 text-center font-semibold">
                      {sz}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {demandMatrix.colors.map((col) => (
                  <tr key={col.key}>
                    <td className="py-1.5 pr-3 whitespace-nowrap">
                      <span className="inline-flex items-center gap-2 text-[11px] font-medium text-[#111111]">
                        <span
                          style={{ backgroundColor: col.hex }}
                          className="h-2.5 w-2.5 rounded-full ring-1 ring-[#D6D4CE]"
                        />
                        {col.label}
                      </span>
                    </td>
                    {demandMatrix.sizes.map((sz) => {
                      const val = demandMatrix.cells[`${col.key}__${sz}`] || 0;
                      const intensity =
                        demandMatrix.max > 0 ? val / demandMatrix.max : 0;

                      let cellClass = "bg-[#F5F3EE] text-[#4A4A4A]/50";
                      if (intensity >= 0.72) {
                        cellClass = "bg-[#111111] text-white font-semibold";
                      } else if (intensity >= 0.45) {
                        cellClass = "bg-[#4A4A4A] text-white font-medium";
                      } else if (intensity >= 0.2) {
                        cellClass = "bg-[#D6D4CE] text-[#111111]";
                      } else if (val > 0) {
                        cellClass = "bg-[#EAE8E3] text-[#111111]";
                      }

                      return (
                        <td
                          key={sz}
                          title={`${col.label} · Talle ${sz}: índice de demanda ${val}`}
                          className={`h-9 min-w-11 text-center text-[11px] tabular-nums transition-colors ${cellClass}`}
                        >
                          {val > 0 ? val : "—"}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex items-center justify-end gap-2 text-[10px] uppercase tracking-[0.16em] text-[#4A4A4A]">
            <span>Baja</span>
            <span className="h-2.5 w-4 bg-[#F5F3EE] border border-[#EAE8E3]" />
            <span className="h-2.5 w-4 bg-[#EAE8E3]" />
            <span className="h-2.5 w-4 bg-[#D6D4CE]" />
            <span className="h-2.5 w-4 bg-[#4A4A4A]" />
            <span className="h-2.5 w-4 bg-[#111111]" />
            <span>Alta demanda</span>
          </div>
        </div>
      </div>
    </div>
  );
}
