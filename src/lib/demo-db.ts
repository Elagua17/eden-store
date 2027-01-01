import {
  SEED_PRODUCTS,
  generateSeedAnalytics,
  generateSeedOrders,
} from "@/data/seed";
import type { AnalyticsEvent, Order, Product } from "@/types";

const DEMO_DB_VERSION = 2;

interface DemoDbState {
  version: number;
  products: Product[];
  orders: Order[];
  analytics: AnalyticsEvent[];
}

const globalForDemo = globalThis as unknown as {
  __edenDemoDb?: DemoDbState;
};

export function getDemoDb(): DemoDbState {
  if (
    !globalForDemo.__edenDemoDb ||
    globalForDemo.__edenDemoDb.version !== DEMO_DB_VERSION
  ) {
    globalForDemo.__edenDemoDb = {
      version: DEMO_DB_VERSION,
      products: structuredClone(SEED_PRODUCTS),
      orders: generateSeedOrders(),
      analytics: generateSeedAnalytics(),
    };
  }
  return globalForDemo.__edenDemoDb;
}
