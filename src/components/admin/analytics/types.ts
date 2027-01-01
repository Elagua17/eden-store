import type { ColorKey, Order, ProductCategory, ProductCut, SizeKey } from "@/types";

export interface ProductMetricRow {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  price: number;
  image_url: string;
  views: number;
  addToCart: number;
  removeFromCart: number;
  whatsappOrders: number;
  confirmedOrders: number;
  conversionRate: number;
  revenue: number;
  opportunityAlert: boolean;
  opportunityReason: string | null;
  breakdown: {
    bySize: { size: SizeKey; cart: number; orders: number }[];
    byColor: {
      color: ColorKey;
      label: string;
      hex: string;
      cart: number;
      orders: number;
    }[];
    byCut: { cut: ProductCut; cart: number; orders: number }[];
  };
}

export interface AnalyticsResponse {
  hasComparison: boolean;
  kpis: {
    visits: number;
    visitsDeltaPct: number | null;
    whatsappOrders: number;
    whatsappOrdersDeltaPct: number | null;
    confirmedRevenue: number;
    confirmedOrdersCount: number;
    confirmedRevenueDeltaPct: number | null;
    conversionRate: number;
    conversionRateDeltaPct: number | null;
    estimatedRevenue: number;
  };
  timeline: { date: string; visitas: number; pedidos: number }[];
  orders: Order[];
  productMetrics: ProductMetricRow[];
  stockRestock: {
    bySize: { size: SizeKey; consultados: number; vendidos: number }[];
    byColor: {
      color: ColorKey;
      label: string;
      hex: string;
      consultados: number;
      vendidos: number;
    }[];
    byCut: { cut: ProductCut; consultados: number; vendidos: number }[];
    demandMatrix: {
      sizes: SizeKey[];
      colors: { key: ColorKey; label: string; hex: string }[];
      cells: Record<string, number>;
      max: number;
    };
  };
  behavior: {
    funnel: {
      step: string;
      count: number;
      pctOfStart: number;
      dropOffPct: number;
    }[];
    byWeekday: { day: string; visitas: number; pedidos: number }[];
    byHourBlock: { block: string; visitas: number; pedidos: number }[];
    topSearches: { term: string; count: number }[];
    topFilters: { type: string; label: string; count: number }[];
  };
}
