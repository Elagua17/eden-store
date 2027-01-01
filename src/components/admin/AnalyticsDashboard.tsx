"use client";

import React, { useCallback, useEffect, useState } from "react";
import { GlobalFilterBar } from "@/components/admin/analytics/GlobalFilterBar";
import { OverviewTab } from "@/components/admin/analytics/OverviewTab";
import { ProductsTab } from "@/components/admin/analytics/ProductsTab";
import { StockRestockTab } from "@/components/admin/analytics/StockRestockTab";
import { BehaviorFunnelTab } from "@/components/admin/analytics/BehaviorFunnelTab";
import type { AnalyticsResponse } from "@/components/admin/analytics/types";
import type { DateRangeKey, OrderStatus, ProductCategory } from "@/types";

type AnalyticsTabKey = "overview" | "products" | "restock" | "behavior";

const TABS: { key: AnalyticsTabKey; label: string }[] = [
  { key: "overview", label: "Resumen General" },
  { key: "products", label: "Por Prenda" },
  { key: "restock", label: "Talles, Colores y Cortes" },
  { key: "behavior", label: "Comportamiento y Embudo" },
];

export function AnalyticsDashboard() {
  const [activeTab, setActiveTab] = useState<AnalyticsTabKey>("overview");
  const [range, setRange] = useState<DateRangeKey>("30d");
  const [category, setCategory] = useState<"all" | ProductCategory>("all");
  const [customFrom, setCustomFrom] = useState(() => {
    const d = new Date(Date.now() - 14 * 24 * 60 * 60 * 1000);
    return d.toISOString().slice(0, 10);
  });
  const [customTo, setCustomTo] = useState(() =>
    new Date().toISOString().slice(0, 10)
  );

  const [data, setData] = useState<AnalyticsResponse | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchAnalytics = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ range, category });
      if (range === "custom") {
        if (customFrom) params.set("from", customFrom);
        if (customTo) params.set("to", customTo);
      }

      const res = await fetch(`/api/analytics?${params.toString()}`);
      if (res.ok) {
        const json = (await res.json()) as AnalyticsResponse;
        setData(json);
      }
    } finally {
      setLoading(false);
    }
  }, [range, category, customFrom, customTo]);

  useEffect(() => {
    fetchAnalytics();
  }, [fetchAnalytics]);

  const handleOrderStatusChange = async (
    orderId: string,
    nextStatus: OrderStatus
  ) => {
    const res = await fetch(`/api/orders/${orderId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus }),
    });
    if (res.ok) {
      fetchAnalytics();
    }
  };

  return (
    <div className="space-y-7">
      {/* Sticky Global Filters */}
      <GlobalFilterBar
        range={range}
        onRangeChange={setRange}
        customFrom={customFrom}
        customTo={customTo}
        onCustomFromChange={setCustomFrom}
        onCustomToChange={setCustomTo}
        category={category}
        onCategoryChange={setCategory}
      />

      {/* 4 Clean Tabs */}
      <div className="border-b border-[#D6D4CE] overflow-x-auto">
        <div className="flex items-center gap-6 min-w-max">
          {TABS.map((tab) => {
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`relative pb-3.5 text-xs font-medium uppercase tracking-[0.16em] transition-colors ${
                  active
                    ? "text-[#111111]"
                    : "text-[#4A4A4A] hover:text-[#111111]"
                }`}
              >
                {tab.label}
                {active && (
                  <span className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#111111]" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Body */}
      {loading && !data ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-32 skeleton-shimmer" />
            ))}
          </div>
          <div className="h-80 w-full skeleton-shimmer" />
        </div>
      ) : data ? (
        <div className={loading ? "opacity-60 transition-opacity" : ""}>
          {activeTab === "overview" && (
            <OverviewTab
              data={data}
              onStatusChange={handleOrderStatusChange}
            />
          )}
          {activeTab === "products" && (
            <ProductsTab products={data.productMetrics} />
          )}
          {activeTab === "restock" && (
            <StockRestockTab stockRestock={data.stockRestock} />
          )}
          {activeTab === "behavior" && (
            <BehaviorFunnelTab behavior={data.behavior} />
          )}
        </div>
      ) : null}
    </div>
  );
}
