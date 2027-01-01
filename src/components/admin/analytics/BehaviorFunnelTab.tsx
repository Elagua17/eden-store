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

interface BehaviorFunnelTabProps {
  behavior: AnalyticsResponse["behavior"];
}

export function BehaviorFunnelTab({ behavior }: BehaviorFunnelTabProps) {
  const { funnel, byWeekday, byHourBlock, topSearches, topFilters } = behavior;

  const handleExportSearches = () => {
    exportToCsv(
      "eden-busquedas-y-filtros.csv",
      ["Tipo", "Término / Filtro", "Usos"],
      [
        ...topSearches.map((s) => ["Búsqueda", s.term, s.count]),
        ...topFilters.map((f) => [`Filtro (${f.type})`, f.label, f.count]),
      ]
    );
  };

  return (
    <div className="space-y-8">
      {/* 1. Conversion Funnel */}
      <div className="border border-[#EAE8E3] bg-white p-6 md:p-8">
        <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#4A4A4A]">
          Embudo de conversión
        </p>
        <h3 className="mt-1 font-display text-base font-bold uppercase tracking-[0.04em] text-[#111111]">
          Recorrido del cliente y caída por etapa
        </h3>

        <div className="mt-7 space-y-4">
          {funnel.map((stage, idx) => {
            const widthPct = Math.max(stage.pctOfStart, stage.count > 0 ? 4 : 0);
            const isFinal = idx === funnel.length - 1;
            return (
              <div key={stage.step} className="space-y-1.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-[10px] text-[#4A4A4A]">
                      0{idx + 1}
                    </span>
                    <span className="font-medium text-[#111111]">
                      {stage.step}
                    </span>
                  </div>

                  <div className="flex items-center gap-4 tabular-nums">
                    {idx > 0 && stage.dropOffPct > 0 && (
                      <span className="text-[11px] text-[#8A6520]">
                        -{stage.dropOffPct}% caída
                      </span>
                    )}
                    <span className="font-semibold text-[#111111]">
                      {stage.count.toLocaleString("es-AR")}
                    </span>
                    <span className="w-12 text-right text-[11px] text-[#4A4A4A]">
                      {stage.pctOfStart}%
                    </span>
                  </div>
                </div>

                <div className="h-3 w-full bg-[#F5F3EE]">
                  <div
                    style={{ width: `${widthPct}%` }}
                    className={`h-full transition-all duration-500 ${
                      isFinal ? "bg-[#223D30]" : "bg-[#111111]"
                    }`}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Peak Days & Hours (Max 2 charts per row) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="border border-[#EAE8E3] bg-white p-6">
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#4A4A4A]">
            Días pico
          </p>
          <h3 className="mt-1 font-display text-sm font-bold uppercase tracking-[0.06em] text-[#111111]">
            Visitas y Pedidos por Día de la Semana
          </h3>
          <div className="mt-5 h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={byWeekday}>
                <CartesianGrid strokeDasharray="3 3" stroke="#EAE8E3" vertical={false} />
                <XAxis
                  dataKey="day"
                  tick={{ fontSize: 11, fill: "#111111" }}
                  axisLine={{ stroke: "#EAE8E3" }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 10, fill: "#4A4A4A" }}
                  axisLine={false}
                  tickLine={false}
                  width={30}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#FFFFFF",
                    border: "1px solid #D6D4CE",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="visitas" name="Visitas" fill="#111111" radius={[2, 2, 0, 0]} />
                <Bar dataKey="pedidos" name="Pedidos WA" fill="#C99A49" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="border border-[#EAE8E3] bg-white p-6">
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#4A4A4A]">
            Franjas horarias
          </p>
          <h3 className="mt-1 font-display text-sm font-bold uppercase tracking-[0.06em] text-[#111111]">
            Actividad por Horario del Día
          </h3>
          <div className="mt-5 h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={byHourBlock}>
                <CartesianGrid strokeDasharray="3 3" stroke="#EAE8E3" vertical={false} />
                <XAxis
                  dataKey="block"
                  tick={{ fontSize: 10, fill: "#111111" }}
                  axisLine={{ stroke: "#EAE8E3" }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 10, fill: "#4A4A4A" }}
                  axisLine={false}
                  tickLine={false}
                  width={30}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#FFFFFF",
                    border: "1px solid #D6D4CE",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="visitas" name="Visitas" fill="#111111" radius={[2, 2, 0, 0]} />
                <Bar dataKey="pedidos" name="Pedidos WA" fill="#223D30" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* 3. Top Searches & Filters */}
      <div className="border border-[#EAE8E3] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EAE8E3] px-6 py-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#4A4A4A]">
              Intención de compra
            </p>
            <h3 className="mt-0.5 font-display text-sm font-bold uppercase tracking-[0.06em] text-[#111111]">
              Búsquedas y Filtros Más Usados en el Catálogo
            </h3>
          </div>

          <button
            type="button"
            onClick={handleExportSearches}
            className="inline-flex items-center gap-1.5 border border-[#D6D4CE] bg-white px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#4A4A4A] hover:border-[#111111] hover:text-[#111111] transition-colors"
          >
            <Download className="h-3.5 w-3.5" strokeWidth={1.5} />
            Exportar CSV
          </button>
        </div>

        <div className="grid grid-cols-1 divide-y divide-[#EAE8E3] md:grid-cols-2 md:divide-y-0 md:divide-x">
          {/* Top Searches */}
          <div className="p-6">
            <h4 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#4A4A4A] mb-4">
              Búsquedas en barra
            </h4>
            {topSearches.length === 0 ? (
              <p className="text-xs text-[#4A4A4A]">
                Sin búsquedas registradas en este período.
              </p>
            ) : (
              <ul className="divide-y divide-[#EAE8E3]">
                {topSearches.map((item) => (
                  <li
                    key={item.term}
                    className="flex items-center justify-between py-2.5 text-xs"
                  >
                    <span className="font-medium text-[#111111]">
                      “{item.term}”
                    </span>
                    <span className="tabular-nums text-[#4A4A4A]">
                      {item.count} {item.count === 1 ? "vez" : "veces"}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Top Filters */}
          <div className="p-6">
            <h4 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#4A4A4A] mb-4">
              Filtros más aplicados
            </h4>
            {topFilters.length === 0 ? (
              <p className="text-xs text-[#4A4A4A]">
                Sin filtros aplicados en este período.
              </p>
            ) : (
              <ul className="divide-y divide-[#EAE8E3]">
                {topFilters.map((item) => (
                  <li
                    key={`${item.type}-${item.label}`}
                    className="flex items-center justify-between py-2.5 text-xs"
                  >
                    <span className="flex items-center gap-2 text-[#111111]">
                      <span className="bg-[#F5F3EE] px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#4A4A4A]">
                        {item.type}
                      </span>
                      <span className="font-medium">{item.label}</span>
                    </span>
                    <span className="tabular-nums text-[#4A4A4A]">
                      {item.count}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
