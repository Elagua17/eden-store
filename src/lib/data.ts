import { getDemoDb } from "@/lib/demo-db";
import {
  createSupabaseServerClient,
  isSupabaseServerConfigured,
} from "@/lib/supabase/server";
import type { Product } from "@/types";

export async function getCatalogProducts(includePaused = false): Promise<Product[]> {
  if (isSupabaseServerConfigured()) {
    const supabase = await createSupabaseServerClient();
    if (supabase) {
      let query = supabase
        .from("products")
        .select("*")
        .order("featured", { ascending: false })
        .order("created_at", { ascending: false });

      if (!includePaused) {
        query = query.in("status", ["active", "sold_out"]);
      }

      const { data, error } = await query;
      if (!error && data && data.length > 0) {
        return data as Product[];
      }
    }
  }

  const db = getDemoDb();
  return includePaused
    ? db.products
    : db.products.filter((p) => p.status !== "paused");
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (isSupabaseServerConfigured()) {
    const supabase = await createSupabaseServerClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("slug", slug)
        .maybeSingle();

      if (!error && data) {
        return data as Product;
      }
    }
  }

  const db = getDemoDb();
  return db.products.find((p) => p.slug === slug) || null;
}

export async function verifyAdminRequest(): Promise<boolean> {
  if (!isSupabaseServerConfigured()) {
    return true; // Demo mode allows full admin preview
  }
  const supabase = await createSupabaseServerClient();
  if (!supabase) return false;

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return false;
  return user.app_metadata?.role === "admin";
}
