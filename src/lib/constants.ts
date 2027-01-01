import type { ColorKey, ProductCategory, ProductCut, SizeKey } from "@/types";

export const BRAND_NAME = "EDÉN.";

export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "5491100000000";

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  "top-crop": "Línea Mujer – Top Crop",
  "oversize-clasico": "Línea Oversize & Clásico",
};

export const CATEGORY_SHORT_LABELS: Record<ProductCategory, string> = {
  "top-crop": "Top Crop",
  "oversize-clasico": "Oversize & Clásico",
};

export const CATEGORY_DEFAULT_SIZES: Record<ProductCategory, SizeKey[]> = {
  "top-crop": ["T", "S", "M"],
  "oversize-clasico": ["S", "M", "L", "XL", "XXL"],
};

export const CATEGORY_DEFAULT_COLORS: Record<ProductCategory, ColorKey[]> = {
  "top-crop": ["blanco", "negro", "crudo", "camel"],
  "oversize-clasico": [
    "crudo",
    "gris",
    "camel",
    "negro",
    "verde-bosque",
    "mostaza",
  ],
};

export const CATEGORY_DEFAULT_CUTS: Record<ProductCategory, ProductCut[]> = {
  "top-crop": ["Top Crop"],
  "oversize-clasico": ["Oversize", "Clásico"],
};

export const ALL_SIZES: SizeKey[] = ["T", "S", "M", "L", "XL", "XXL"];

export const COLOR_PALETTE: Record<
  ColorKey,
  { label: string; hex: string; border?: boolean }
> = {
  blanco: { label: "Blanco", hex: "#FFFFFF", border: true },
  crudo: { label: "Crudo", hex: "#EFECE4", border: true },
  gris: { label: "Gris", hex: "#8E8D8A" },
  camel: { label: "Camel", hex: "#C29B6B" },
  mostaza: { label: "Mostaza", hex: "#C99A49" },
  "verde-bosque": { label: "Verde Bosque", hex: "#223D30" },
  negro: { label: "Negro", hex: "#141414" },
};

export const ALL_COLORS: ColorKey[] = [
  "blanco",
  "crudo",
  "gris",
  "camel",
  "mostaza",
  "verde-bosque",
  "negro",
];

export function formatARS(amount: number): string {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function stockKey(color: ColorKey, size: SizeKey): string {
  return `${color}__${size}`;
}

export function getTotalStock(stock: Record<string, number>): number {
  return Object.values(stock || {}).reduce((acc, qty) => acc + (qty || 0), 0);
}
