"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { COLOR_PALETTE, formatARS } from "@/lib/constants";
import { getSessionId } from "@/lib/track";

export function CartDrawer() {
  const {
    items,
    isOpen,
    subtotal,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const [customerName, setCustomerName] = useState("");
  const [customerNote, setCustomerNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [lastOrder, setLastOrder] = useState<{
    code: string;
    whatsappUrl: string;
  } | null>(null);

  const handleCheckoutWhatsApp = async () => {
    if (items.length === 0 || submitting) return;
    setSubmitting(true);

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items,
          customerName,
          customerNote,
          sessionId: getSessionId(),
        }),
      });

      const data = await res.json();
      if (res.ok && data.whatsapp_url) {
        setLastOrder({
          code: data.order?.order_code || "EDN",
          whatsappUrl: data.whatsapp_url,
        });
        window.open(data.whatsapp_url, "_blank", "noopener,noreferrer");
        clearCart();
        setCustomerName("");
        setCustomerNote("");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeCart}
            className="fixed inset-0 z-50 bg-[#111111]/40 backdrop-blur-[2px]"
          />

          {/* Slide-over Panel */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
            className="fixed top-0 right-0 bottom-0 z-50 flex w-full max-w-md flex-col bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#EAE8E3] px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-4 w-4 text-[#111111]" strokeWidth={1.5} />
                <h2 className="font-display text-sm font-bold uppercase tracking-[0.2em] text-[#111111]">
                  Tu Bolsa
                </h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  setLastOrder(null);
                  closeCart();
                }}
                className="p-1.5 text-[#4A4A4A] hover:text-[#111111] transition-colors"
                aria-label="Cerrar bolsa"
              >
                <X className="h-5 w-5" strokeWidth={1.4} />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {lastOrder && items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-10">
                  <CheckCircle2
                    className="h-10 w-10 text-[#223D30]"
                    strokeWidth={1.3}
                  />
                  <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#223D30]">
                    Pedido Registrado · {lastOrder.code}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-bold uppercase tracking-[0.04em] text-[#111111]">
                    Redirigiendo a WhatsApp
                  </h3>
                  <p className="mt-2 max-w-xs text-xs font-light leading-relaxed text-[#4A4A4A]">
                    Si no se abrió automáticamente la conversación, hacé clic en
                    el botón de abajo para enviar tu pedido.
                  </p>
                  <a
                    href={lastOrder.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 bg-[#111111] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white hover:bg-[#223D30] transition-colors"
                  >
                    Abrir WhatsApp
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                  </a>
                </div>
              ) : items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12">
                  <ShoppingBag
                    className="h-9 w-9 text-[#D6D4CE]"
                    strokeWidth={1.2}
                  />
                  <p className="mt-4 font-display text-sm font-bold uppercase tracking-[0.12em] text-[#111111]">
                    Tu bolsa está vacía
                  </p>
                  <p className="mt-2 max-w-xs text-xs font-light text-[#4A4A4A]">
                    Explorá la colección y elegí tu corte, color y talle favorito.
                  </p>
                </div>
              ) : (
                <div className="flex flex-col divide-y divide-[#EAE8E3]">
                  {items.map((item) => {
                    const colorInfo = COLOR_PALETTE[item.color];
                    return (
                      <div key={item.key} className="flex gap-4 py-5 first:pt-0">
                        <div className="h-24 w-20 shrink-0 overflow-hidden bg-[#EAE8E3]">
                          <img
                            src={item.image_url}
                            alt={item.name}
                            className="h-full w-full object-cover"
                          />
                        </div>

                        <div className="flex flex-1 flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="font-display text-xs font-bold uppercase tracking-[0.08em] text-[#111111]">
                                {item.name}
                              </h3>
                              <button
                                type="button"
                                onClick={() => removeItem(item.key)}
                                className="text-[#4A4A4A] hover:text-[#111111] transition-colors"
                                aria-label="Eliminar prenda"
                              >
                                <Trash2 className="h-3.5 w-3.5" strokeWidth={1.4} />
                              </button>
                            </div>

                            <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-[#4A4A4A]">
                              <span>{item.cut}</span>
                              <span>·</span>
                              <span>Talle {item.size}</span>
                              <span>·</span>
                              <span className="inline-flex items-center gap-1">
                                <span
                                  style={{
                                    backgroundColor: colorInfo?.hex || "#111111",
                                  }}
                                  className="h-2.5 w-2.5 rounded-full ring-1 ring-[#D6D4CE]"
                                />
                                {colorInfo?.label || item.color}
                              </span>
                            </div>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center border border-[#D6D4CE]">
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(item.key, item.quantity - 1)
                                }
                                className="px-2.5 py-1 text-[#111111] hover:bg-[#F5F3EE]"
                                aria-label="Disminuir cantidad"
                              >
                                <Minus className="h-3 w-3" strokeWidth={1.5} />
                              </button>
                              <span className="px-3 text-xs font-medium tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(item.key, item.quantity + 1)
                                }
                                className="px-2.5 py-1 text-[#111111] hover:bg-[#F5F3EE]"
                                aria-label="Aumentar cantidad"
                              >
                                <Plus className="h-3 w-3" strokeWidth={1.5} />
                              </button>
                            </div>

                            <span className="text-xs font-semibold text-[#111111] tabular-nums">
                              {formatARS(item.unit_price * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Footer Checkout */}
            {items.length > 0 && (
              <div className="border-t border-[#EAE8E3] bg-[#F5F3EE]/60 px-6 py-5">
                <div className="mb-4 grid grid-cols-1 gap-2.5">
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Tu nombre (opcional)"
                    className="w-full border border-[#D6D4CE] bg-white px-3.5 py-2 text-xs text-[#111111] placeholder:text-[#4A4A4A]/60 focus:border-[#111111] focus:outline-none"
                  />
                  <input
                    type="text"
                    value={customerNote}
                    onChange={(e) => setCustomerNote(e.target.value)}
                    placeholder="Nota de envío o consulta (opcional)"
                    className="w-full border border-[#D6D4CE] bg-white px-3.5 py-2 text-xs text-[#111111] placeholder:text-[#4A4A4A]/60 focus:border-[#111111] focus:outline-none"
                  />
                </div>

                <div className="flex items-baseline justify-between mb-4">
                  <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#4A4A4A]">
                    Subtotal
                  </span>
                  <span className="font-display text-lg font-bold text-[#111111] tabular-nums">
                    {formatARS(subtotal)}
                  </span>
                </div>

                <button
                  type="button"
                  disabled={submitting}
                  onClick={handleCheckoutWhatsApp}
                  className="flex w-full items-center justify-center gap-2.5 bg-[#111111] px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-white transition-colors hover:bg-[#223D30] disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.5} />
                      Preparando pedido...
                    </>
                  ) : (
                    <>
                      Comprar por WhatsApp
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                    </>
                  )}
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
