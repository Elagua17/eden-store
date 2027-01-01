import { NextRequest, NextResponse } from "next/server";
import { ALL_COLORS, ALL_SIZES, COLOR_PALETTE } from "@/lib/constants";
import { getCatalogProducts, verifyAdminRequest } from "@/lib/data";
import { getDemoDb } from "@/lib/demo-db";
import {
  createSupabaseServerClient,
  isSupabaseServerConfigured,
} from "@/lib/supabase/server";
import type {
  AnalyticsEvent,
  ColorKey,
  DateRangeKey,
  Order,
  Product,
  ProductCategory,
  ProductCut,
  SizeKey,
} from "@/types";

const ALLOWED_EVENTS = [
  "page_view",
  "product_view",
  "add_to_cart",
  "remove_from_cart",
  "whatsapp_checkout",
  "search_query",
];

function computePeriodBounds(
  range: DateRangeKey,
  customFrom?: string | null,
  customTo?: string | null
): { start: Date | null; end: Date; prevStart: Date | null; prevEnd: Date | null } {
  const now = new Date();
  const end = new Date(now);

  if (range === "today") {
    const start = new Date(now);
    start.setHours(0, 0, 0, 0);
    const prevEnd = new Date(start.getTime() - 1);
    const prevStart = new Date(start.getTime() - 24 * 60 * 60 * 1000);
    return { start, end, prevStart, prevEnd };
  }

  if (range === "7d") {
    const ms = 7 * 24 * 60 * 60 * 1000;
    const start = new Date(now.getTime() - ms);
    const prevEnd = new Date(start.getTime() - 1);
    const prevStart = new Date(start.getTime() - ms);
    return { start, end, prevStart, prevEnd };
  }

  if (range === "30d") {
    const ms = 30 * 24 * 60 * 60 * 1000;
    const start = new Date(now.getTime() - ms);
    const prevEnd = new Date(start.getTime() - 1);
    const prevStart = new Date(start.getTime() - ms);
    return { start, end, prevStart, prevEnd };
  }

  if (range === "this_month") {
    const start = new Date(now.getFullYear(), now.getMonth(), 1, 0, 0, 0, 0);
    const duration = now.getTime() - start.getTime();
    const prevEnd = new Date(start.getTime() - 1);
    const prevStart = new Date(start.getTime() - Math.max(duration, 24 * 60 * 60 * 1000));
    return { start, end, prevStart, prevEnd };
  }

  if (range === "custom" && customFrom) {
    const start = new Date(`${customFrom}T00:00:00`);
    const endDate = customTo ? new Date(`${customTo}T23:59:59`) : now;
    const duration = Math.max(
      endDate.getTime() - start.getTime(),
      24 * 60 * 60 * 1000
    );
    const prevEnd = new Date(start.getTime() - 1);
    const prevStart = new Date(start.getTime() - duration);
    return { start, end: endDate, prevStart, prevEnd };
  }

  return { start: null, end, prevStart: null, prevEnd: null };
}

function deltaPct(current: number, previous: number): number | null {
  if (previous === 0) {
    return current > 0 ? 100 : 0;
  }
  return Number((((current - previous) / previous) * 100).toFixed(1));
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const eventType = body.event_type;
    if (!ALLOWED_EVENTS.includes(eventType)) {
      return NextResponse.json({ error: "Evento inválido" }, { status: 400 });
    }

    const payload = {
      event_type: eventType,
      product_id: body.product_id || null,
      product_name: body.product_name || null,
      category: body.category || null,
      size: body.size || null,
      color: body.color || null,
      metadata:
        body.metadata && typeof body.metadata === "object" ? body.metadata : {},
      session_id: body.session_id || null,
      path: body.path || null,
    };

    if (isSupabaseServerConfigured()) {
      const supabase = await createSupabaseServerClient();
      if (supabase) {
        await supabase.from("analytics_events").insert(payload);
        return NextResponse.json({ ok: true });
      }
    }

    const db = getDemoDb();
    db.analytics.unshift({
      id: `evt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      ...payload,
      created_at: new Date().toISOString(),
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Payload inválido" }, { status: 400 });
  }
}

export async function GET(request: NextRequest) {
  const isAdmin = await verifyAdminRequest();
  if (!isAdmin) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const sp = request.nextUrl.searchParams;
  const range = (sp.get("range") || "30d") as DateRangeKey;
  const fromParam = sp.get("from");
  const toParam = sp.get("to");
  const categoryFilter = (sp.get("category") || "all") as
    | "all"
    | ProductCategory;

  const bounds = computePeriodBounds(range, fromParam, toParam);

  let allEvents: AnalyticsEvent[] = [];
  let allOrders: Order[] = [];
  const allProducts: Product[] = await getCatalogProducts(true);

  if (isSupabaseServerConfigured()) {
    const supabase = await createSupabaseServerClient();
    if (supabase) {
      let evQuery = supabase
        .from("analytics_events")
        .select("*")
        .order("created_at", { ascending: true });
      let ordQuery = supabase
        .from("orders")
        .select("*")
        .order("created_at", { ascending: false });

      if (bounds.prevStart) {
        evQuery = evQuery.gte("created_at", bounds.prevStart.toISOString());
        ordQuery = ordQuery.gte("created_at", bounds.prevStart.toISOString());
      }

      const [evRes, ordRes] = await Promise.all([evQuery, ordQuery]);
      if (!evRes.error && evRes.data) allEvents = evRes.data as AnalyticsEvent[];
      if (!ordRes.error && ordRes.data) allOrders = ordRes.data as Order[];
    }
  } else {
    const db = getDemoDb();
    allEvents = db.analytics;
    allOrders = db.orders;
  }

  const inRange = (iso: string, start: Date | null, end: Date) => {
    const t = new Date(iso).getTime();
    if (start && t < start.getTime()) return false;
    if (t > end.getTime()) return false;
    return true;
  };

  const matchCategoryEvent = (ev: AnalyticsEvent) => {
    if (categoryFilter === "all") return true;
    const cat = ev.category || ev.metadata?.category;
    // Keep global store events (page_view / whatsapp_checkout / search_query) when unfiltered or matching
    if (!cat) {
      return (
        ev.event_type === "page_view" ||
        ev.event_type === "whatsapp_checkout" ||
        ev.event_type === "search_query"
      );
    }
    return cat === categoryFilter;
  };

  const filterOrderByCategory = (ord: Order): Order | null => {
    if (categoryFilter === "all") return ord;
    const matchingItems = (ord.items || []).filter(
      (i) => i.category === categoryFilter
    );
    if (matchingItems.length === 0) return null;
    const partialTotal = matchingItems.reduce(
      (sum, i) => sum + i.unit_price * i.quantity,
      0
    );
    return { ...ord, items: matchingItems, total_amount: partialTotal };
  };

  // Current period datasets
  const events = allEvents
    .filter((e) => inRange(e.created_at, bounds.start, bounds.end))
    .filter(matchCategoryEvent);

  const orders = allOrders
    .filter((o) => inRange(o.created_at, bounds.start, bounds.end))
    .map(filterOrderByCategory)
    .filter((o): o is Order => o !== null);

  // Previous period datasets for % comparison
  const prevEvents =
    bounds.prevStart && bounds.prevEnd
      ? allEvents
          .filter((e) => inRange(e.created_at, bounds.prevStart, bounds.prevEnd!))
          .filter(matchCategoryEvent)
      : [];

  const prevOrders =
    bounds.prevStart && bounds.prevEnd
      ? allOrders
          .filter((o) => inRange(o.created_at, bounds.prevStart, bounds.prevEnd!))
          .map(filterOrderByCategory)
          .filter((o): o is Order => o !== null)
      : [];

  // ── 1. Overview KPIs + Period Comparison ──────────────────────────────────
  const countVisits = (evs: AnalyticsEvent[]) =>
    evs.filter(
      (e) => e.event_type === "page_view" || e.event_type === "product_view"
    ).length;

  const visits = countVisits(events);
  const prevVisits = countVisits(prevEvents);

  const whatsappOrders = orders.length;
  const prevWhatsappOrders = prevOrders.length;

  const confirmedOrdersList = orders.filter((o) => o.status === "confirmed");
  const prevConfirmedList = prevOrders.filter((o) => o.status === "confirmed");

  const confirmedRevenue = confirmedOrdersList.reduce(
    (sum, o) => sum + Number(o.total_amount || 0),
    0
  );
  const prevConfirmedRevenue = prevConfirmedList.reduce(
    (sum, o) => sum + Number(o.total_amount || 0),
    0
  );

  const conversionRate =
    visits > 0 ? Number(((whatsappOrders / visits) * 100).toFixed(2)) : 0;
  const prevConversionRate =
    prevVisits > 0
      ? Number(((prevWhatsappOrders / prevVisits) * 100).toFixed(2))
      : 0;

  const estimatedRevenue = orders.reduce(
    (sum, o) => sum + Number(o.total_amount || 0),
    0
  );

  // Daily Timeline
  const dayMap = new Map<
    string,
    { sortKey: string; date: string; visitas: number; pedidos: number }
  >();

  const getDayEntry = (iso: string) => {
    const d = new Date(iso);
    const sortKey = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(
      2,
      "0"
    )}-${String(d.getDate()).padStart(2, "0")}`;
    const label = `${String(d.getDate()).padStart(2, "0")}/${String(
      d.getMonth() + 1
    ).padStart(2, "0")}`;
    const existing = dayMap.get(sortKey);
    if (existing) return existing;
    const created = { sortKey, date: label, visitas: 0, pedidos: 0 };
    dayMap.set(sortKey, created);
    return created;
  };

  for (const ev of events) {
    if (ev.event_type === "page_view" || ev.event_type === "product_view") {
      getDayEntry(ev.created_at).visitas += 1;
    }
  }
  for (const ord of orders) {
    getDayEntry(ord.created_at).pedidos += 1;
  }

  const timeline = Array.from(dayMap.values())
    .sort((a, b) => a.sortKey.localeCompare(b.sortKey))
    .map(({ date, visitas, pedidos }) => ({ date, visitas, pedidos }));

  // ── 2. Per-Product Table + Drill-Down Breakdown ───────────────────────────
  const productsPool =
    categoryFilter === "all"
      ? allProducts
      : allProducts.filter((p) => p.category === categoryFilter);

  const productMetrics = productsPool.map((prod) => {
    const prodEvents = events.filter(
      (e) =>
        e.product_id === prod.id ||
        e.metadata?.product_id === prod.id ||
        e.product_name === prod.name
    );

    const views = prodEvents.filter((e) => e.event_type === "product_view").length;
    const addToCartEvents = prodEvents.filter((e) => e.event_type === "add_to_cart");
    const addToCart = addToCartEvents.length;
    const removeFromCart = prodEvents.filter(
      (e) => e.event_type === "remove_from_cart"
    ).length;

    const matchingOrderItems: { item: Order["items"][number]; status: Order["status"] }[] = [];
    for (const ord of orders) {
      for (const it of ord.items || []) {
        if (it.product_id === prod.id || it.product_name === prod.name) {
          matchingOrderItems.push({ item: it, status: ord.status });
        }
      }
    }

    const wspOrdersCount = matchingOrderItems.reduce(
      (sum, x) => sum + (x.item.quantity || 1),
      0
    );
    const confirmedCount = matchingOrderItems
      .filter((x) => x.status === "confirmed")
      .reduce((sum, x) => sum + (x.item.quantity || 1), 0);
    const revenue = matchingOrderItems
      .filter((x) => x.status === "confirmed")
      .reduce((sum, x) => sum + x.item.unit_price * (x.item.quantity || 1), 0);

    const prodConv =
      views > 0 ? Number(((wspOrdersCount / views) * 100).toFixed(1)) : 0;

    // Breakdown by size, color, cut
    const sizeMap = new Map<SizeKey, { cart: number; orders: number }>();
    const colorMap = new Map<ColorKey, { cart: number; orders: number }>();
    const cutMap = new Map<ProductCut, { cart: number; orders: number }>();

    for (const sz of prod.sizes) sizeMap.set(sz, { cart: 0, orders: 0 });
    for (const c of prod.colors) colorMap.set(c, { cart: 0, orders: 0 });
    for (const cut of prod.cuts) cutMap.set(cut, { cart: 0, orders: 0 });

    for (const ev of addToCartEvents) {
      const sz = (ev.size || ev.metadata?.size) as SizeKey | null;
      const col = (ev.color || ev.metadata?.color) as ColorKey | null;
      const cut = ev.metadata?.cut as ProductCut | null;
      if (sz) {
        const entry = sizeMap.get(sz) || { cart: 0, orders: 0 };
        entry.cart += 1;
        sizeMap.set(sz, entry);
      }
      if (col) {
        const entry = colorMap.get(col) || { cart: 0, orders: 0 };
        entry.cart += 1;
        colorMap.set(col, entry);
      }
      if (cut) {
        const entry = cutMap.get(cut) || { cart: 0, orders: 0 };
        entry.cart += 1;
        cutMap.set(cut, entry);
      }
    }

    for (const { item } of matchingOrderItems) {
      const qty = item.quantity || 1;
      const sEntry = sizeMap.get(item.size) || { cart: 0, orders: 0 };
      sEntry.orders += qty;
      sizeMap.set(item.size, sEntry);

      const cEntry = colorMap.get(item.color) || { cart: 0, orders: 0 };
      cEntry.orders += qty;
      colorMap.set(item.color, cEntry);

      const cutEntry = cutMap.get(item.cut) || { cart: 0, orders: 0 };
      cutEntry.orders += qty;
      cutMap.set(item.cut, cutEntry);
    }

    const cartRate = views > 0 ? addToCart / views : 0;
    const opportunityAlert = views >= 8 && cartRate < 0.18;

    return {
      id: prod.id,
      slug: prod.slug,
      name: prod.name,
      category: prod.category,
      price: prod.price,
      image_url: prod.images[0]?.url || "/images/oversize-front.jpg",
      views,
      addToCart,
      removeFromCart,
      whatsappOrders: wspOrdersCount,
      confirmedOrders: confirmedCount,
      conversionRate: prodConv,
      revenue,
      opportunityAlert,
      opportunityReason: opportunityAlert
        ? `Alta exposición (${views} vistas) pero baja intención de carrito (${addToCart} clics). Considerá revisar fotos de portada o precio.`
        : null,
      breakdown: {
        bySize: Array.from(sizeMap.entries()).map(([size, stats]) => ({
          size,
          ...stats,
        })),
        byColor: Array.from(colorMap.entries()).map(([color, stats]) => ({
          color,
          label: COLOR_PALETTE[color]?.label || color,
          hex: COLOR_PALETTE[color]?.hex || "#111111",
          ...stats,
        })),
        byCut: Array.from(cutMap.entries()).map(([cut, stats]) => ({
          cut,
          ...stats,
        })),
      },
    };
  });

  // ── 3. Sizes, Colors, Cuts & Demand Matrix (Restock) ──────────────────────
  const sizeGlobal = new Map<SizeKey, { consultados: number; vendidos: number }>();
  for (const sz of ALL_SIZES) sizeGlobal.set(sz, { consultados: 0, vendidos: 0 });

  const colorGlobal = new Map<ColorKey, { consultados: number; vendidos: number }>();
  for (const col of ALL_COLORS) {
    colorGlobal.set(col, { consultados: 0, vendidos: 0 });
  }

  const cutGlobal = new Map<ProductCut, { consultados: number; vendidos: number }>([
    ["Oversize", { consultados: 0, vendidos: 0 }],
    ["Clásico", { consultados: 0, vendidos: 0 }],
    ["Top Crop", { consultados: 0, vendidos: 0 }],
  ]);

  const matrixCells: Record<string, number> = {};
  let matrixMax = 0;

  const bumpMatrix = (color: ColorKey, size: SizeKey, weight: number) => {
    const k = `${color}__${size}`;
    matrixCells[k] = (matrixCells[k] || 0) + weight;
    if (matrixCells[k] > matrixMax) matrixMax = matrixCells[k];
  };

  for (const ev of events) {
    if (ev.event_type === "add_to_cart") {
      const sz = (ev.size || ev.metadata?.size) as SizeKey | null;
      const col = (ev.color || ev.metadata?.color) as ColorKey | null;
      const cut = ev.metadata?.cut as ProductCut | null;

      if (sz && sizeGlobal.has(sz)) sizeGlobal.get(sz)!.consultados += 1;
      if (col && colorGlobal.has(col)) colorGlobal.get(col)!.consultados += 1;
      if (cut && cutGlobal.has(cut)) cutGlobal.get(cut)!.consultados += 1;
      if (sz && col) bumpMatrix(col, sz, 1);
    }
  }

  for (const ord of orders) {
    const isConfirmed = ord.status === "confirmed";
    for (const item of ord.items || []) {
      const qty = item.quantity || 1;
      if (sizeGlobal.has(item.size)) {
        sizeGlobal.get(item.size)!.consultados += qty;
        if (isConfirmed) sizeGlobal.get(item.size)!.vendidos += qty;
      }
      if (colorGlobal.has(item.color)) {
        colorGlobal.get(item.color)!.consultados += qty;
        if (isConfirmed) colorGlobal.get(item.color)!.vendidos += qty;
      }
      if (cutGlobal.has(item.cut)) {
        cutGlobal.get(item.cut)!.consultados += qty;
        if (isConfirmed) cutGlobal.get(item.cut)!.vendidos += qty;
      }
      bumpMatrix(item.color, item.size, isConfirmed ? qty * 2 : qty);
    }
  }

  const stockRestock = {
    bySize: ALL_SIZES.map((size) => ({
      size,
      ...sizeGlobal.get(size)!,
    })),
    byColor: ALL_COLORS.map((color) => ({
      color,
      label: COLOR_PALETTE[color].label,
      hex: COLOR_PALETTE[color].hex,
      ...colorGlobal.get(color)!,
    })).sort((a, b) => b.consultados + b.vendidos - (a.consultados + a.vendidos)),
    byCut: Array.from(cutGlobal.entries()).map(([cut, stats]) => ({
      cut,
      ...stats,
    })),
    demandMatrix: {
      sizes: ALL_SIZES,
      colors: ALL_COLORS.map((key) => ({
        key,
        label: COLOR_PALETTE[key].label,
        hex: COLOR_PALETTE[key].hex,
      })),
      cells: matrixCells,
      max: matrixMax,
    },
  };

  // ── 4. Behavior & Funnel ──────────────────────────────────────────────────
  const pageViews = events.filter((e) => e.event_type === "page_view").length;
  const prodViews = events.filter((e) => e.event_type === "product_view").length;
  const cartAdds = events.filter((e) => e.event_type === "add_to_cart").length;
  const waClicks = Math.max(
    events.filter((e) => e.event_type === "whatsapp_checkout").length,
    orders.length
  );
  const confirmedCountTotal = confirmedOrdersList.length;

  const rawFunnel = [
    { step: "Visita a la tienda", count: Math.max(pageViews, prodViews) },
    { step: "Vista de prenda", count: prodViews },
    { step: "Agregado al carrito", count: cartAdds },
    { step: "Clic a WhatsApp", count: waClicks },
    { step: "Venta confirmada", count: confirmedCountTotal },
  ];

  const baseCount = rawFunnel[0].count || 1;
  const funnel = rawFunnel.map((item, idx) => {
    const prevCount = idx === 0 ? item.count : rawFunnel[idx - 1].count;
    const dropOffPct =
      idx === 0 || prevCount === 0
        ? 0
        : Number(
            Math.max(0, ((prevCount - item.count) / prevCount) * 100).toFixed(1)
          );
    return {
      ...item,
      pctOfStart: Number(((item.count / baseCount) * 100).toFixed(1)),
      dropOffPct,
    };
  });

  const WEEKDAYS = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
  const weekdayOrdered = [1, 2, 3, 4, 5, 6, 0];
  const weekdayStats = new Map<number, { visitas: number; pedidos: number }>();
  for (let i = 0; i < 7; i++) weekdayStats.set(i, { visitas: 0, pedidos: 0 });

  const HOUR_BLOCKS = [
    "00–04",
    "04–08",
    "08–12",
    "12–16",
    "16–20",
    "20–24",
  ];
  const hourStats = HOUR_BLOCKS.map((block) => ({
    block,
    visitas: 0,
    pedidos: 0,
  }));

  for (const ev of events) {
    if (ev.event_type === "page_view" || ev.event_type === "product_view") {
      const d = new Date(ev.created_at);
      weekdayStats.get(d.getDay())!.visitas += 1;
      const bIdx = Math.min(5, Math.floor(d.getHours() / 4));
      hourStats[bIdx].visitas += 1;
    }
  }
  for (const ord of orders) {
    const d = new Date(ord.created_at);
    weekdayStats.get(d.getDay())!.pedidos += 1;
    const bIdx = Math.min(5, Math.floor(d.getHours() / 4));
    hourStats[bIdx].pedidos += 1;
  }

  const byWeekday = weekdayOrdered.map((dayIdx) => ({
    day: WEEKDAYS[dayIdx],
    ...weekdayStats.get(dayIdx)!,
  }));

  // Searches & Filters
  const searchMap = new Map<string, number>();
  const filterMap = new Map<string, { type: string; label: string; count: number }>();

  for (const ev of events) {
    if (ev.event_type !== "search_query") continue;
    const fType = ev.metadata?.filter_type;
    const q = ev.metadata?.query;
    const fVal = ev.metadata?.filter_value;

    if (fType === "search" && q) {
      const key = q.trim().toLowerCase();
      searchMap.set(key, (searchMap.get(key) || 0) + 1);
    } else if (fType && fVal) {
      const k = `${fType}:${fVal}`;
      const existing = filterMap.get(k) || { type: fType, label: fVal, count: 0 };
      existing.count += 1;
      filterMap.set(k, existing);
    }
  }

  const topSearches = Array.from(searchMap.entries())
    .map(([term, count]) => ({ term, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);

  const topFilters = Array.from(filterMap.values())
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);

  return NextResponse.json({
    hasComparison: Boolean(bounds.prevStart),
    kpis: {
      visits,
      visitsDeltaPct: bounds.prevStart ? deltaPct(visits, prevVisits) : null,
      whatsappOrders,
      whatsappOrdersDeltaPct: bounds.prevStart
        ? deltaPct(whatsappOrders, prevWhatsappOrders)
        : null,
      confirmedRevenue,
      confirmedOrdersCount: confirmedOrdersList.length,
      confirmedRevenueDeltaPct: bounds.prevStart
        ? deltaPct(confirmedRevenue, prevConfirmedRevenue)
        : null,
      conversionRate,
      conversionRateDeltaPct: bounds.prevStart
        ? deltaPct(conversionRate, prevConversionRate)
        : null,
      estimatedRevenue,
    },
    timeline,
    orders,
    productMetrics,
    stockRestock,
    behavior: {
      funnel,
      byWeekday,
      byHourBlock: hourStats,
      topSearches,
      topFilters,
    },
  });
}
