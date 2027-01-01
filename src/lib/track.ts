import type {
  AnalyticsEventType,
  AnalyticsMetadata,
  ColorKey,
  ProductCategory,
  SizeKey,
} from "@/types";

export function getSessionId(): string {
  if (typeof window === "undefined") return "";
  const key = "eden_session_id";
  let id = sessionStorage.getItem(key);
  if (!id) {
    id = `s_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
    sessionStorage.setItem(key, id);
  }
  return id;
}

export function trackEvent(payload: {
  event_type: AnalyticsEventType;
  product_id?: string | null;
  product_name?: string | null;
  category?: ProductCategory | null;
  size?: SizeKey | null;
  color?: ColorKey | null;
  metadata?: AnalyticsMetadata;
  path?: string | null;
}) {
  if (typeof window === "undefined") return;

  const metadata: AnalyticsMetadata = {
    product_id: payload.product_id ?? payload.metadata?.product_id ?? null,
    product_name: payload.product_name ?? payload.metadata?.product_name ?? null,
    category: payload.category ?? payload.metadata?.category ?? null,
    size: payload.size ?? payload.metadata?.size ?? null,
    color: payload.color ?? payload.metadata?.color ?? null,
    cut: payload.metadata?.cut ?? null,
    price: payload.metadata?.price ?? null,
    query: payload.metadata?.query ?? null,
    filter_type: payload.metadata?.filter_type ?? null,
    filter_value: payload.metadata?.filter_value ?? null,
  };

  const body = JSON.stringify({
    event_type: payload.event_type,
    product_id: payload.product_id ?? null,
    product_name: payload.product_name ?? null,
    category: payload.category ?? null,
    size: payload.size ?? null,
    color: payload.color ?? null,
    metadata,
    session_id: getSessionId(),
    path: payload.path ?? window.location.pathname,
  });

  if (navigator.sendBeacon) {
    const blob = new Blob([body], { type: "application/json" });
    navigator.sendBeacon("/api/analytics", blob);
  } else {
    fetch("/api/analytics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: true,
    }).catch(() => {});
  }
}
