"use client";

import React, { useEffect, useState } from "react";
import { Edit3, PauseCircle, PlayCircle, Plus, Trash2 } from "lucide-react";
import {
  CATEGORY_SHORT_LABELS,
  formatARS,
  getTotalStock,
} from "@/lib/constants";
import { ProductFormModal } from "@/components/admin/ProductFormModal";
import type { Product, ProductStatus } from "@/types";

const STATUS_BADGE: Record<
  ProductStatus,
  { label: string; className: string }
> = {
  active: {
    label: "Activo",
    className: "bg-[#223D30]/10 text-[#223D30]",
  },
  paused: {
    label: "Pausado",
    className: "bg-[#C99A49]/15 text-[#8A6520]",
  },
  sold_out: {
    label: "Agotado",
    className: "bg-[#111111]/10 text-[#111111]",
  },
};

export function ProductsManager() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalProduct, setModalProduct] = useState<Product | null | undefined>(
    undefined
  );

  const loadProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/products?includePaused=true");
      const data = await res.json();
      if (res.ok && Array.isArray(data.products)) {
        setProducts(data.products);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleTogglePause = async (product: Product) => {
    const nextStatus: ProductStatus =
      product.status === "paused" ? "active" : "paused";
    const res = await fetch(`/api/products/${product.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus }),
    });
    if (res.ok) {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === product.id ? { ...p, status: nextStatus } : p
        )
      );
    }
  };

  const handleDelete = async (product: Product) => {
    if (!confirm(`¿Eliminar la prenda "${product.name}"?`)) return;
    const res = await fetch(`/api/products/${product.id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setProducts((prev) => prev.filter((p) => p.id !== product.id));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-xl font-black uppercase tracking-[-0.02em] text-[#111111]">
            Prendas ({products.length})
          </h2>
          <p className="text-xs font-light text-[#4A4A4A]">
            Creá, editá, pausá o subí fotografías directamente a Supabase
            Storage.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setModalProduct(null)}
          className="inline-flex items-center gap-2 bg-[#111111] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white hover:bg-[#223D30] transition-colors"
        >
          <Plus className="h-4 w-4" strokeWidth={1.6} />
          Nueva Prenda
        </button>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-16 w-full skeleton-shimmer" />
          ))}
        </div>
      ) : (
        <div className="overflow-x-auto border border-[#EAE8E3] bg-white">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[#EAE8E3] bg-[#F5F3EE] text-[10px] font-semibold uppercase tracking-[0.18em] text-[#4A4A4A]">
              <tr>
                <th className="px-4 py-3.5">Prenda</th>
                <th className="px-4 py-3.5">Categoría</th>
                <th className="px-4 py-3.5">Precio</th>
                <th className="px-4 py-3.5">Stock Total</th>
                <th className="px-4 py-3.5">Estado</th>
                <th className="px-4 py-3.5 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAE8E3]">
              {products.map((product) => {
                const thumb =
                  product.images[0]?.url || "/images/oversize-front.jpg";
                const totalStock = getTotalStock(product.stock);
                const badge = STATUS_BADGE[product.status];
                return (
                  <tr key={product.id} className="hover:bg-[#F5F3EE]/40">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="h-12 w-9 shrink-0 overflow-hidden bg-[#EAE8E3]">
                          <img
                            src={thumb}
                            alt={product.name}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div>
                          <p className="font-display font-bold uppercase tracking-[0.06em] text-[#111111]">
                            {product.name}
                          </p>
                          <p className="text-[11px] text-[#4A4A4A]">
                            {product.sizes.join(", ")} · {product.colors.length}{" "}
                            colores
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-[#4A4A4A]">
                      {CATEGORY_SHORT_LABELS[product.category]}
                    </td>
                    <td className="px-4 py-3 font-medium tabular-nums text-[#111111]">
                      {formatARS(product.price)}
                    </td>
                    <td className="px-4 py-3 tabular-nums text-[#4A4A4A]">
                      {totalStock} u.
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-block px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] ${badge.className}`}
                      >
                        {badge.label}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => handleTogglePause(product)}
                          title={
                            product.status === "paused" ? "Activar" : "Pausar"
                          }
                          className="p-1.5 text-[#4A4A4A] hover:text-[#111111] transition-colors"
                        >
                          {product.status === "paused" ? (
                            <PlayCircle className="h-4 w-4" strokeWidth={1.5} />
                          ) : (
                            <PauseCircle
                              className="h-4 w-4"
                              strokeWidth={1.5}
                            />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => setModalProduct(product)}
                          title="Editar prenda"
                          className="p-1.5 text-[#4A4A4A] hover:text-[#111111] transition-colors"
                        >
                          <Edit3 className="h-4 w-4" strokeWidth={1.5} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(product)}
                          title="Eliminar prenda"
                          className="p-1.5 text-[#4A4A4A] hover:text-red-700 transition-colors"
                        >
                          <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {modalProduct !== undefined && (
        <ProductFormModal
          product={modalProduct}
          onClose={() => setModalProduct(undefined)}
          onSaved={(saved) => {
            setProducts((prev) => {
              const exists = prev.some((p) => p.id === saved.id);
              return exists
                ? prev.map((p) => (p.id === saved.id ? saved : p))
                : [saved, ...prev];
            });
            setModalProduct(undefined);
          }}
        />
      )}
    </div>
  );
}
