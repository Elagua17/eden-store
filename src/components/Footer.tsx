import React from "react";
import Link from "next/link";
import { BRAND_NAME, WHATSAPP_NUMBER } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-[#EAE8E3] bg-[#F5F3EE] text-[#111111]">
      <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-24">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-4xl md:text-5xl font-black uppercase tracking-[-0.04em]">
              {BRAND_NAME}
            </p>
            <p className="mt-4 max-w-sm text-sm font-light leading-relaxed text-[#4A4A4A]">
              Indumentaria contemporánea de líneas limpias, algodón heavyweight y
              mensaje atemporal. Diseñada en tiradas cuidadas.
            </p>
          </div>

          <div className="md:col-span-2 flex flex-col gap-3">
            <h4 className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#4A4A4A]">
              Colección
            </h4>
            <Link
              href="/#catalogo"
              className="text-xs text-[#111111] hover:opacity-60 transition-opacity"
            >
              Todas las prendas
            </Link>
            <Link
              href="/#top-crop"
              className="text-xs text-[#111111] hover:opacity-60 transition-opacity"
            >
              Línea Mujer – Top Crop
            </Link>
            <Link
              href="/#oversize"
              className="text-xs text-[#111111] hover:opacity-60 transition-opacity"
            >
              Oversize & Clásico
            </Link>
          </div>

          <div className="md:col-span-2 flex flex-col gap-3">
            <h4 className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#4A4A4A]">
              Atención
            </h4>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER.replace(/[^\d]/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-[#111111] hover:opacity-60 transition-opacity"
            >
              WhatsApp Directo
            </a>
            <Link
              href="/#manifiesto"
              className="text-xs text-[#111111] hover:opacity-60 transition-opacity"
            >
              Cuidado de prendas
            </Link>
            <Link
              href="/admin"
              className="text-xs text-[#4A4A4A] hover:text-[#111111] transition-colors"
            >
              Panel Admin
            </Link>
          </div>

          <div className="md:col-span-3 flex flex-col gap-3">
            <h4 className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#4A4A4A]">
              Compras
            </h4>
            <p className="text-xs font-light leading-relaxed text-[#4A4A4A]">
              Seleccioná corte, color y talle en tu bolsa. Finalizá el pedido por
              WhatsApp para coordinar envío a todo el país o retiro.
            </p>
          </div>
        </div>

        <div className="mt-16 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-[#D6D4CE] pt-8 text-[11px] text-[#4A4A4A]">
          <p>© {new Date().getFullYear()} EDÉN. Todos los derechos reservados.</p>
          <p className="uppercase tracking-[0.2em] text-[10px]">
            Minimal Streetwear · Editorial Archive
          </p>
        </div>
      </div>
    </footer>
  );
}
