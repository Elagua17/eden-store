"use client";

import React from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  ArrowDownRight,
  ArrowUpRight,
  Download,
} from "lucide-react";
import { COLOR_PALETTE, formatARS } from "@/lib/constants";
import { exportToCsv } from "@/lib/csv";
import type { OrderStatus } from "@/types";
import type { AnalyticsResponse } from "@/components/admin/analytics/types";

interface OverviewTabProps {
  data: AnalyticsResponse;
  onStatusChange: (orderId: string, status: OrderStatus) => void;
}

export function OverviewTab({ data, onStatusChange }: OverviewTabProps) {
  const { kpis, timeline, orders, hasComparison } = data;

  const handleExportOrders = () => {
    exportToCsv(
      "eden-pedidos-whatsapp.csv",
      ["Código", "Fecha", "Cliente", "Nota", "Prendas", "Total ARS", "Estado"],
      orders.map((o) => [
        o.order_code,
        new Date(o.created_at).toLocaleString("es-AR"),
        o.customer_name || "Visitante",
        o.customer_note || "",
        (o.items || [])
          .map(
            (i) =>
              `${i.quantity}x ${i.product_name} (${i.cut}, ${i.size}, ${
                COLOR_PALETTE[i.color]?.label || i.color
              })`
          )
          .join(" | "),
        o.total_amount,
        o.status,
      ])
    );
  };

  return (
    <div className="space-y-8">
      {/* 4 Minimalist KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiStatCard
          label="Visitas"
          value={kpis.visits.toLocaleString("es-AR")}
          delta={hasComparison ? kpis.visitsDeltaPct : null}
          hint="Vistas de tienda y prendas"
        />
        <KpiStatCard
          label="Pedidos a WhatsApp"
          value={String(kpis.whatsappOrders)}
          delta={hasComparison ? kpis.whatsappOrdersDeltaPct : null}
          hint={`Estimado ${formatARS(kpis.estimatedRevenue)}`}
        />
        <KpiStatCard
          label="Ventas Confirmadas"
          value={formatARS(kpis.confirmedRevenue)}
          delta={hasComparison ? kpis.confirmedRevenueDeltaPct : null}
          hint={`${kpis.confirmedOrdersCount} pedidos confirmados`}
          highlight
        />
        <KpiStatCard
          label="Tasa de Conversión"
          value={`${kpis.conversionRate}%`}
          delta={hasComparison ? kpis.conversionRateDeltaPct : null}
          hint="Visitas vs. pedidos a WhatsApp"
        />
      </div>

      {/* 1 Main Evolution Chart */}
      <div className="border border-[#EAE8E3] bg-white p-6 md:p-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#4A4A4A]">
              Evolución diaria
            </p>
            <h3 className="mt-1 font-display text-base font-bold uppercase tracking-[0.04em] text-[#111111]">
              Visitas vs. Pedidos iniciados a WhatsApp
            </h3>
          </div>
          <div className="flex items-center gap-5 text-[11px] text-[#4A4A4A]">
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#111111]" />
              Visitas
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#C99A49]" />
              Pedidos WhatsApp
            </span>
          </div>
        </div>

        <div className="mt-6 h-72 w-full">
          {timeline.length === 0 ? (
            <div className="flex h-full items-center justify-center text-xs text-[#4A4A4A]">
              Sin actividad registrada en este período.
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={timeline}>
                <defs>
                  <linearGradient id="ovVisits" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#111111" stopOpacity={0.14} />
                    <stop offset="95%" stopColor="#111111" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="ovOrders" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#C99A49" stopOpacity={0.28} />
                    <stop offset="95%" stopColor="#C99A49" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#EAE8E3" vertical={false} />
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 10, fill: "#4A4A4A" }}
                  axisLine={{ stroke: "#EAE8E3" }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 10, fill: "#4A4A4A" }}
                  axisLine={false}
                  tickLine={false}
                  width={32}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#FFFFFF",
                    border: "1px solid #D6D4CE",
                    fontSize: "12px",
                    boxShadow: "0 4px 16px rgba(17,17,17,0.06)",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="visitas"
                  name="Visitas"
                  stroke="#111111"
                  strokeWidth={1.75}
                  fill="url(#ovVisits)"
                />
                <Area
                  type="monotone"
                  dataKey="pedidos"
                  name="Pedidos WA"
                  stroke="#C99A49"
                  strokeWidth={2}
                  fill="url(#ovOrders)"
                />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* Compact Recent WhatsApp Orders Table */}
      <div className="border border-[#EAE8E3] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EAE8E3] px-6 py-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#4A4A4A]">
              Seguimiento rápido
            </p>
            <h3 className="mt-0.5 font-display text-sm font-bold uppercase tracking-[0.06em] text-[#111111]">
              Últimos Pedidos a WhatsApp ({orders.length})
            </h3>
          </div>

          <button
            type="button"
            onClick={handleExportOrders}
            className="inline-flex items-center gap-1.5 border border-[#D6D4CE] bg-white px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#4A4A4A] hover:border-[#111111] hover:text-[#111111] transition-colors"
          >
            <Download className="h-3.5 w-3.5" strokeWidth={1.5} />
            Exportar CSV
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[#EAE8E3] bg-[#F5F3EE] text-[10px] font-semibold uppercase tracking-[0.18em] text-[#4A4A4A]">
              <tr>
                <th className="px-5 py-3">Código</th>
                <th className="px-5 py-3">Fecha</th>
                <th className="px-5 py-3">Cliente</th>
                <th className="px-5 py-3">Detalle</th>
                <th className="px-5 py-3">Total</th>
                <th className="px-5 py-3">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAE8E3]">
              {orders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-10 text-center text-[#4A4A4A]">
                    No hay pedidos registrados en este período.
                  </td>
                </tr>
              ) : (
                orders.slice(0, 12).map((order) => (
                  <tr key={order.id} className="hover:bg-[#F5F3EE]/40">
                    <td className="px-5 py-3.5 font-mono text-[11px] font-semibold text-[#111111]">
                      {order.order_code}
                    </td>
                    <td className="px-5 py-3.5 text-[#4A4A4A] whitespace-nowrap">
                      {new Date(order.created_at).toLocaleDateString("es-AR", {
                        day: "2-digit",
                        month: "2-digit",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </td>
                    <td className="px-5 py-3.5 text-[#111111] font-medium">
                      {order.customer_name || "Visitante"}
                    </td>
                    <td className="px-5 py-3.5 text-[11px] text-[#4A4A4A]">
                      {(order.items || [])
                        .map(
                          (it) =>
                            `${it.quantity}× ${it.product_name} (${it.cut} · ${it.size})`
                        )
                        .join(", ")}
                    </td>
                    <td className="px-5 py-3.5 font-semibold tabular-nums text-[#111111] whitespace-nowrap">
                      {formatARS(order.total_amount)}
                    </td>
                    <td className="px-5 py-3.5">
                      <select
                        value={order.status}
                        onChange={(e) =>
                          onStatusChange(order.id, e.target.value as OrderStatus)
                        }
                        className={`border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] focus:outline-none ${
                          order.status === "confirmed"
                            ? "border-[#223D30]/30 bg-[#223D30]/10 text-[#223D30]"
                            : order.status === "cancelled"
                            ? "border-[#D6D4CE] bg-[#F5F3EE] text-[#4A4A4A]"
                            : "border-[#C99A49]/40 bg-[#C99A49]/15 text-[#8A6520]"
                        }`}
                      >
                        <option value="pending">Pendiente</option>
                        <option value="confirmed">Confirmado</option>
                        <option value="cancelled">Cancelado</option>
                      </select>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function KpiStatCard({
  label,
  value,
  delta,
  hint,
  highlight = false,
}: {
  label: string;
  value: string;
  delta: number | null;
  hint: string;
  highlight?: boolean;
}) {
  const isPositive = delta !== null && delta >= 0;

  return (
    <div
      className={`border p-6 flex flex-col justify-between ${
        highlight
          ? "border-[#223D30] bg-[#223D30] text-white"
          : "border-[#EAE8E3] bg-white text-[#111111]"
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span
          className={`text-[10px] font-semibold uppercase tracking-[0.22em] ${
            highlight ? "text-[#F5F3EE]/80" : "text-[#4A4A4A]"
          }`}
        >
          {label}
        </span>

        {delta !== null && (
          <span
            className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-semibold tabular-nums ${
              highlight
                ? "bg-white/10 text-[#F5F3EE]"
                : isPositive
                ? "bg-[#223D30]/10 text-[#223D30]"
                : "bg-[#C99A49]/15 text-[#8A6520]"
            }`}
          >
            {isPositive ? (
              <ArrowUpRight className="h-3 w-3" strokeWidth={1.6} />
            ) : (
              <ArrowDownRight className="h-3 w-3" strokeWidth={1.6} />
            )}
            {isPositive ? `+${delta}%` : `${delta}%`}
          </span>
        )}
      </div>

      <div className="mt-5">
        <p className="font-display text-2xl sm:text-[28px] font-black tracking-[-0.02em] tabular-nums">
          {value}
        </p>
        <p
          className={`mt-1.5 text-[11px] font-light ${
            highlight ? "text-[#F5F3EE]/70" : "text-[#4A4A4A]"
          }`}
        >
          {hint}
        </p>
      </div>
    </div>
  );
}
