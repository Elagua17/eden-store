import { COLOR_PALETTE, WHATSAPP_NUMBER, formatARS } from "@/lib/constants";
import type { CartItem } from "@/types";

export function buildWhatsAppOrderUrl(params: {
  orderCode: string;
  items: CartItem[];
  total: number;
  customerName?: string;
  customerNote?: string;
  phoneNumber?: string;
}): string {
  const { orderCode, items, total, customerName, customerNote, phoneNumber } =
    params;

  const lines: string[] = [
    `*EDÉN.* — Nuevo Pedido (${orderCode})`,
    "────────────────────────",
  ];

  if (customerName?.trim()) {
    lines.push(`*Cliente:* ${customerName.trim()}`);
  }

  lines.push("");
  lines.push("*Detalle de prendas:*");

  items.forEach((item, index) => {
    const colorLabel = COLOR_PALETTE[item.color]?.label || item.color;
    const subtotal = formatARS(item.unit_price * item.quantity);
    lines.push(
      `${index + 1}. *${item.name}*` +
        `\n   Corte: ${item.cut} · Talle: ${item.size} · Color: ${colorLabel}` +
        `\n   Cant.: ${item.quantity} × ${formatARS(item.unit_price)} = ${subtotal}`
    );
  });

  lines.push("");
  lines.push("────────────────────────");
  lines.push(`*TOTAL ESTIMADO:* ${formatARS(total)}`);

  if (customerNote?.trim()) {
    lines.push("");
    lines.push(`*Nota:* ${customerNote.trim()}`);
  }

  lines.push("");
  lines.push("¡Hola EDÉN.! Quiero confirmar disponibilidad y coordinar pago/envío.");

  const cleanPhone = (phoneNumber || WHATSAPP_NUMBER).replace(/[^\d]/g, "");
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
    lines.join("\n")
  )}`;
}
