"use client";

import React, { useState } from "react";
import { Loader2, X } from "lucide-react";
import {
  ALL_COLORS,
  ALL_SIZES,
  CATEGORY_DEFAULT_COLORS,
  CATEGORY_DEFAULT_CUTS,
  CATEGORY_DEFAULT_SIZES,
  COLOR_PALETTE,
  stockKey,
} from "@/lib/constants";
import { ImageUploader } from "@/components/admin/ImageUploader";
import type {
  ColorKey,
  Product,
  ProductCategory,
  ProductCut,
  ProductImage,
  ProductStatus,
  SizeKey,
} from "@/types";

interface ProductFormModalProps {
  product: Product | null;
  onClose: () => void;
  onSaved: (product: Product) => void;
}

const ALL_CUTS: ProductCut[] = ["Top Crop", "Oversize", "Clásico"];

export function ProductFormModal({
  product,
  onClose,
  onSaved,
}: ProductFormModalProps) {
  const isEditing = Boolean(product);

  const [name, setName] = useState(product?.name || "");
  const [category, setCategory] = useState<ProductCategory>(
    product?.category || "oversize-clasico"
  );
  const [cuts, setCuts] = useState<ProductCut[]>(
    product?.cuts || CATEGORY_DEFAULT_CUTS["oversize-clasico"]
  );
  const [price, setPrice] = useState<string>(
    product ? String(product.price) : "38500"
  );
  const [status, setStatus] = useState<ProductStatus>(
    product?.status || "active"
  );
  const [featured, setFeatured] = useState<boolean>(product?.featured || false);
  const [description, setDescription] = useState(product?.description || "");
  const [fabricDetails, setFabricDetails] = useState(
    product?.fabric_details ||
      "Algodón 100% peinado 280 gsm. Cuello en ribb compacto y terminación en doble costura."
  );
  const [sizes, setSizes] = useState<SizeKey[]>(
    product?.sizes || CATEGORY_DEFAULT_SIZES["oversize-clasico"]
  );
  const [colors, setColors] = useState<ColorKey[]>(
    product?.colors || CATEGORY_DEFAULT_COLORS["oversize-clasico"]
  );
  const [images, setImages] = useState<ProductImage[]>(product?.images || []);
  const [stock, setStock] = useState<Record<string, number>>(
    product?.stock || {}
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCategoryChange = (nextCategory: ProductCategory) => {
    setCategory(nextCategory);
    if (!isEditing) {
      setCuts(CATEGORY_DEFAULT_CUTS[nextCategory]);
      setSizes(CATEGORY_DEFAULT_SIZES[nextCategory]);
      setColors(CATEGORY_DEFAULT_COLORS[nextCategory]);
    }
  };

  const toggleItem = <T extends string>(
    list: T[],
    item: T,
    setter: (next: T[]) => void
  ) => {
    if (list.includes(item)) {
      if (list.length === 1) return; // keep at least one
      setter(list.filter((i) => i !== item));
    } else {
      setter([...list, item]);
    }
  };

  const handleStockChange = (color: ColorKey, size: SizeKey, val: string) => {
    const qty = Math.max(0, parseInt(val || "0", 10) || 0);
    setStock((prev) => ({ ...prev, [stockKey(color, size)]: qty }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Ingresá un nombre para la prenda.");
      return;
    }

    setSaving(true);
    setError(null);

    const payload = {
      name: name.trim().toUpperCase(),
      category,
      cuts,
      price: Number(price) || 0,
      status,
      featured,
      description,
      fabric_details: fabricDetails,
      sizes,
      colors,
      images,
      stock,
    };

    try {
      const endpoint = isEditing
        ? `/api/products/${product!.id}`
        : "/api/products";
      const method = isEditing ? "PATCH" : "POST";

      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "No se pudo guardar la prenda");
      }

      onSaved(data.product);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error inesperado");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#111111]/45 p-4 backdrop-blur-[2px]">
      <div className="flex max-h-[92vh] w-full max-w-3xl flex-col bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#EAE8E3] px-6 py-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#4A4A4A]">
              Gestión de Catálogo
            </p>
            <h2 className="font-display text-lg font-bold uppercase tracking-[0.04em] text-[#111111]">
              {isEditing ? `Editar · ${product?.name}` : "Nueva Prenda"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-[#4A4A4A] hover:text-[#111111]"
            aria-label="Cerrar"
          >
            <X className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>

        {/* Form Body */}
        <form
          onSubmit={handleSubmit}
          className="flex-1 overflow-y-auto px-6 py-6 space-y-6"
        >
          {error && (
            <div className="border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
              {error}
            </div>
          )}

          {/* Basic Info */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#4A4A4A] mb-1.5">
                Nombre de la prenda
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ej. ARCA"
                className="w-full border border-[#D6D4CE] px-3.5 py-2.5 text-xs uppercase text-[#111111] focus:border-[#111111] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#4A4A4A] mb-1.5">
                Precio (ARS)
              </label>
              <input
                type="number"
                required
                min={0}
                step={500}
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full border border-[#D6D4CE] px-3.5 py-2.5 text-xs text-[#111111] focus:border-[#111111] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#4A4A4A] mb-1.5">
                Categoría
              </label>
              <select
                value={category}
                onChange={(e) =>
                  handleCategoryChange(e.target.value as ProductCategory)
                }
                className="w-full border border-[#D6D4CE] bg-white px-3.5 py-2.5 text-xs text-[#111111] focus:border-[#111111] focus:outline-none"
              >
                <option value="top-crop">Línea Mujer – Top Crop</option>
                <option value="oversize-clasico">Línea Oversize & Clásico</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#4A4A4A] mb-1.5">
                Estado
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as ProductStatus)}
                className="w-full border border-[#D6D4CE] bg-white px-3.5 py-2.5 text-xs text-[#111111] focus:border-[#111111] focus:outline-none"
              >
                <option value="active">Activo (visible en tienda)</option>
                <option value="paused">Pausado (oculto en tienda)</option>
                <option value="sold_out">Agotado (visible sin stock)</option>
              </select>
            </div>
          </div>

          <label className="inline-flex items-center gap-2.5 text-xs text-[#111111] cursor-pointer">
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
              className="h-4 w-4 accent-[#111111]"
            />
            Marcar como prenda destacada en catálogo
          </label>

          {/* Descriptions */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#4A4A4A] mb-1.5">
                Descripción editorial
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full border border-[#D6D4CE] px-3.5 py-2 text-xs text-[#111111] focus:border-[#111111] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#4A4A4A] mb-1.5">
                Detalle de tela y confección
              </label>
              <textarea
                rows={3}
                value={fabricDetails}
                onChange={(e) => setFabricDetails(e.target.value)}
                className="w-full border border-[#D6D4CE] px-3.5 py-2 text-xs text-[#111111] focus:border-[#111111] focus:outline-none"
              />
            </div>
          </div>

          {/* Cuts, Sizes & Colors */}
          <div className="space-y-4 border-t border-[#EAE8E3] pt-5">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#4A4A4A] mb-2">
                Cortes disponibles
              </p>
              <div className="flex flex-wrap gap-2">
                {ALL_CUTS.map((cut) => {
                  const active = cuts.includes(cut);
                  return (
                    <button
                      key={cut}
                      type="button"
                      onClick={() => toggleItem(cuts, cut, setCuts)}
                      className={`border px-3.5 py-1.5 text-xs transition-colors ${
                        active
                          ? "border-[#111111] bg-[#111111] text-white"
                          : "border-[#D6D4CE] bg-white text-[#111111]"
                      }`}
                    >
                      {cut}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#4A4A4A] mb-2">
                Talles disponibles
              </p>
              <div className="flex flex-wrap gap-2">
                {ALL_SIZES.map((sz) => {
                  const active = sizes.includes(sz);
                  return (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => toggleItem(sizes, sz, setSizes)}
                      className={`min-w-10 border px-3 py-1.5 text-xs transition-colors ${
                        active
                          ? "border-[#111111] bg-[#111111] text-white"
                          : "border-[#D6D4CE] bg-white text-[#111111]"
                      }`}
                    >
                      {sz}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#4A4A4A] mb-2">
                Colores disponibles
              </p>
              <div className="flex flex-wrap gap-2">
                {ALL_COLORS.map((c) => {
                  const active = colors.includes(c);
                  const info = COLOR_PALETTE[c];
                  return (
                    <button
                      key={c}
                      type="button"
                      onClick={() => toggleItem(colors, c, setColors)}
                      className={`inline-flex items-center gap-2 border px-3 py-1.5 text-xs transition-colors ${
                        active
                          ? "border-[#111111] bg-[#111111] text-white"
                          : "border-[#D6D4CE] bg-white text-[#111111]"
                      }`}
                    >
                      <span
                        style={{ backgroundColor: info.hex }}
                        className="h-3 w-3 rounded-full ring-1 ring-[#D6D4CE]"
                      />
                      {info.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Stock Matrix */}
          <div className="border-t border-[#EAE8E3] pt-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#4A4A4A] mb-3">
              Stock por Color y Talle
            </p>
            <div className="overflow-x-auto border border-[#EAE8E3]">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F5F3EE] text-[10px] uppercase tracking-[0.16em] text-[#4A4A4A]">
                  <tr>
                    <th className="px-3 py-2">Color</th>
                    {sizes.map((sz) => (
                      <th key={sz} className="px-2 py-2 text-center">
                        {sz}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE8E3]">
                  {colors.map((c) => (
                    <tr key={c}>
                      <td className="px-3 py-2 font-medium text-[#111111] whitespace-nowrap">
                        <span className="inline-flex items-center gap-2">
                          <span
                            style={{ backgroundColor: COLOR_PALETTE[c].hex }}
                            className="h-2.5 w-2.5 rounded-full ring-1 ring-[#D6D4CE]"
                          />
                          {COLOR_PALETTE[c].label}
                        </span>
                      </td>
                      {sizes.map((sz) => {
                        const key = stockKey(c, sz);
                        return (
                          <td key={sz} className="px-2 py-1.5 text-center">
                            <input
                              type="number"
                              min={0}
                              value={stock[key] ?? 0}
                              onChange={(e) =>
                                handleStockChange(c, sz, e.target.value)
                              }
                              className="w-14 border border-[#D6D4CE] px-1.5 py-1 text-center text-xs tabular-nums focus:border-[#111111] focus:outline-none"
                            />
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Drag & Drop Image Uploader */}
          <div className="border-t border-[#EAE8E3] pt-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#4A4A4A] mb-3">
              Imágenes de la Prenda
            </p>
            <ImageUploader images={images} onChange={setImages} />
          </div>

          {/* Footer Actions */}
          <div className="flex items-center justify-end gap-3 border-t border-[#EAE8E3] pt-5">
            <button
              type="button"
              onClick={onClose}
              className="border border-[#D6D4CE] px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#111111] hover:border-[#111111]"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 bg-[#111111] px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white hover:bg-[#223D30] disabled:opacity-60"
            >
              {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              {isEditing ? "Guardar cambios" : "Crear prenda"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
