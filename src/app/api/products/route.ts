import { NextRequest, NextResponse } from "next/server";
import { getCatalogProducts, verifyAdminRequest } from "@/lib/data";
import { getDemoDb } from "@/lib/demo-db";
import {
  createSupabaseServerClient,
  isSupabaseServerConfigured,
} from "@/lib/supabase/server";
import type { Product } from "@/types";

function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export async function GET(request: NextRequest) {
  const includePaused =
    request.nextUrl.searchParams.get("includePaused") === "true";

  const canIncludePaused = includePaused ? await verifyAdminRequest() : false;
  const products = await getCatalogProducts(canIncludePaused);

  return NextResponse.json({ products });
}

export async function POST(request: NextRequest) {
  const isAdmin = await verifyAdminRequest();
  if (!isAdmin) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const body = await request.json();
  const name = String(body.name || "").trim().toUpperCase();
  if (!name) {
    return NextResponse.json(
      { error: "El nombre de la prenda es obligatorio" },
      { status: 400 }
    );
  }

  const slug = body.slug ? slugify(String(body.slug)) : slugify(name);
  const now = new Date().toISOString();

  const payload = {
    slug,
    name,
    category: body.category || "oversize-clasico",
    cuts: Array.isArray(body.cuts) ? body.cuts : ["Oversize", "Clásico"],
    price: Number(body.price) || 0,
    description: String(body.description || ""),
    fabric_details: String(body.fabric_details || ""),
    sizes: Array.isArray(body.sizes) ? body.sizes : ["S", "M", "L", "XL"],
    colors: Array.isArray(body.colors) ? body.colors : ["crudo", "negro"],
    images: Array.isArray(body.images) ? body.images : [],
    stock: body.stock && typeof body.stock === "object" ? body.stock : {},
    status: body.status || "active",
    featured: Boolean(body.featured),
  };

  if (isSupabaseServerConfigured()) {
    const supabase = await createSupabaseServerClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("products")
        .insert(payload)
        .select("*")
        .single();

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }
      return NextResponse.json({ product: data }, { status: 201 });
    }
  }

  const db = getDemoDb();
  const newProduct: Product = {
    id: `prod-${Date.now()}`,
    ...payload,
    created_at: now,
    updated_at: now,
  };
  db.products.unshift(newProduct);
  return NextResponse.json({ product: newProduct }, { status: 201 });
}
