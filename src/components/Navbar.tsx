"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShoppingBag, ShieldCheck, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { BRAND_NAME } from "@/lib/constants";

export function Navbar() {
  const pathname = usePathname();
  const { totalItems, openCart } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#EAE8E3] text-[#111111]">
        <div className="mx-auto flex h-16 md:h-20 max-w-[1440px] items-center justify-between px-5 md:px-10">
          {/* Left: Mobile menu + Nav links */}
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="md:hidden p-1.5 -ml-1.5 text-[#111111] hover:opacity-70 transition-opacity"
              aria-label="Abrir menú"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" strokeWidth={1.4} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.4} />
              )}
            </button>

            <nav className="hidden md:flex items-center gap-7 text-[11px] font-medium uppercase tracking-[0.18em]">
              <Link
                href="/#catalogo"
                className="hover:opacity-60 transition-opacity"
              >
                Catálogo
              </Link>
              <Link
                href="/#top-crop"
                className="hover:opacity-60 transition-opacity"
              >
                Top Crop
              </Link>
              <Link
                href="/#oversize"
                className="hover:opacity-60 transition-opacity"
              >
                Oversize & Clásico
              </Link>
              <Link
                href="/#manifiesto"
                className="hover:opacity-60 transition-opacity"
              >
                Editorial
              </Link>
            </nav>
          </div>

          {/* Center: Brand Wordmark */}
          <Link
            href="/"
            className="font-display text-2xl md:text-[26px] font-black uppercase tracking-[-0.04em] text-[#111111]"
          >
            {BRAND_NAME}
          </Link>

          {/* Right: Admin + Cart */}
          <div className="flex items-center gap-5">
            <Link
              href="/admin"
              className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#4A4A4A] hover:text-[#111111] transition-colors"
            >
              <ShieldCheck className="h-3.5 w-3.5" strokeWidth={1.4} />
              Admin
            </Link>

            <button
              type="button"
              onClick={openCart}
              className="relative inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#111111] hover:opacity-65 transition-opacity"
              aria-label="Abrir carrito"
            >
              <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.4} />
              <span className="hidden sm:inline">Bolsa</span>
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#111111] px-1.5 text-[10px] font-semibold text-white">
                {totalItems}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 top-16 z-30 border-b border-[#EAE8E3] bg-white px-6 py-8 md:hidden"
          >
            <nav className="flex flex-col gap-5 text-xs font-medium uppercase tracking-[0.2em] text-[#111111]">
              <Link
                href="/#catalogo"
                onClick={() => setMobileMenuOpen(false)}
              >
                Catálogo Completo
              </Link>
              <Link
                href="/#top-crop"
                onClick={() => setMobileMenuOpen(false)}
              >
                Línea Mujer – Top Crop
              </Link>
              <Link
                href="/#oversize"
                onClick={() => setMobileMenuOpen(false)}
              >
                Línea Oversize & Clásico
              </Link>
              <Link
                href="/#manifiesto"
                onClick={() => setMobileMenuOpen(false)}
              >
                Manifiesto Editorial
              </Link>
              <div className="pt-4 border-t border-[#EAE8E3]">
                <Link
                  href="/admin"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex items-center gap-2 text-[#4A4A4A]"
                >
                  <ShieldCheck className="h-4 w-4" strokeWidth={1.4} />
                  Panel Administrador
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
