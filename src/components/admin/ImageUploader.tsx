"use client";

import React, { useRef, useState } from "react";
import { ImagePlus, Loader2, Trash2, UploadCloud } from "lucide-react";
import { compressImageFile, fileToDataUrl } from "@/lib/image-compress";
import {
  createSupabaseBrowserClient,
  isSupabaseConfigured,
} from "@/lib/supabase/client";
import type { ImageRole, ProductImage } from "@/types";

interface ImageUploaderProps {
  images: ProductImage[];
  onChange: (images: ProductImage[]) => void;
}

const ROLE_OPTIONS: { value: ImageRole; label: string }[] = [
  { value: "frente", label: "Frente" },
  { value: "espalda", label: "Espalda" },
  { value: "detalle", label: "Detalle" },
];

export function ImageUploader({ images, onChange }: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const assignDefaultRole = (existingCount: number): ImageRole => {
    if (existingCount === 0) return "frente";
    if (existingCount === 1) return "espalda";
    return "detalle";
  };

  const processFiles = async (fileList: FileList | File[]) => {
    const files = Array.from(fileList).filter((f) => f.type.startsWith("image/"));
    if (files.length === 0) return;

    setUploading(true);
    setErrorMsg(null);

    try {
      const nextImages: ProductImage[] = [...images];
      const supabase = isSupabaseConfigured()
        ? createSupabaseBrowserClient()
        : null;

      for (const rawFile of files) {
        const compressed = await compressImageFile(rawFile, 1400, 0.84);
        let url: string;

        if (supabase) {
          const filePath = `garments/${Date.now()}-${Math.random()
            .toString(36)
            .slice(2, 8)}.webp`;
          const { error: uploadError } = await supabase.storage
            .from("product-images")
            .upload(filePath, compressed, {
              contentType: compressed.type,
              upsert: true,
            });

          if (uploadError) {
            throw new Error(uploadError.message);
          }

          const { data: pubData } = supabase.storage
            .from("product-images")
            .getPublicUrl(filePath);
          url = pubData.publicUrl;
        } else {
          // Local demo mode fallback: compressed WebP data URL
          url = await fileToDataUrl(compressed);
        }

        nextImages.push({
          url,
          label: assignDefaultRole(nextImages.length),
          alt: rawFile.name.replace(/\.[^.]+$/, ""),
        });
      }

      onChange(nextImages);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Error al subir imágenes"
      );
    } finally {
      setUploading(false);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    if (e.dataTransfer.files?.length) {
      processFiles(e.dataTransfer.files);
    }
  };

  const updateRole = (idx: number, role: ImageRole) => {
    onChange(
      images.map((img, i) => (i === idx ? { ...img, label: role } : img))
    );
  };

  const removeImage = (idx: number) => {
    onChange(images.filter((_, i) => i !== idx));
  };

  return (
    <div className="space-y-4">
      {/* Drag & Drop Zone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={`flex cursor-pointer flex-col items-center justify-center border border-dashed px-6 py-8 text-center transition-colors ${
          dragging
            ? "border-[#111111] bg-[#EAE8E3]"
            : "border-[#D6D4CE] bg-[#F5F3EE]/60 hover:border-[#111111]"
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => {
            if (e.target.files?.length) {
              processFiles(e.target.files);
              e.target.value = "";
            }
          }}
        />
        {uploading ? (
          <>
            <Loader2
              className="h-6 w-6 animate-spin text-[#111111]"
              strokeWidth={1.5}
            />
            <p className="mt-3 text-xs font-medium text-[#111111]">
              Optimizando y subiendo imágenes...
            </p>
          </>
        ) : (
          <>
            <UploadCloud className="h-6 w-6 text-[#4A4A4A]" strokeWidth={1.4} />
            <p className="mt-3 text-xs font-medium text-[#111111]">
              Arrastrá fotos aquí o hacé clic para seleccionar
            </p>
            <p className="mt-1 text-[11px] font-light text-[#4A4A4A]">
              Compresión automática a WebP · Subida directa a Supabase Storage
              (frente, espalda, detalle)
            </p>
          </>
        )}
      </div>

      {errorMsg && (
        <p className="text-xs text-red-700 bg-red-50 border border-red-200 px-3 py-2">
          {errorMsg}
        </p>
      )}

      {/* Instant Previews */}
      {images.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {images.map((img, idx) => (
            <div
              key={`${img.url.slice(0, 32)}-${idx}`}
              className="border border-[#EAE8E3] bg-white p-2"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-[#EAE8E3]">
                <img
                  src={img.url}
                  alt={img.alt || `Imagen ${idx + 1}`}
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => removeImage(idx)}
                  className="absolute top-2 right-2 bg-white/90 p-1.5 text-[#111111] hover:bg-[#111111] hover:text-white transition-colors"
                  aria-label="Eliminar foto"
                >
                  <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                </button>
              </div>
              <div className="mt-2">
                <select
                  value={img.label}
                  onChange={(e) => updateRole(idx, e.target.value as ImageRole)}
                  className="w-full border border-[#D6D4CE] bg-[#F5F3EE] px-2 py-1 text-[11px] font-medium uppercase tracking-[0.12em] text-[#111111] focus:border-[#111111] focus:outline-none"
                >
                  {ROLE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex items-center gap-2 text-xs text-[#4A4A4A]">
          <ImagePlus className="h-4 w-4" strokeWidth={1.4} />
          Todavía no cargaste imágenes para esta prenda.
        </div>
      )}
    </div>
  );
}
