import { NextRequest, NextResponse } from "next/server";
import { verifyAdminRequest } from "@/lib/data";
import { getDemoDb } from "@/lib/demo-db";
import {
  createSupabaseServerClient,
  isSupabaseServerConfigured,
} from "@/lib/supabase/server";
import type { OrderStatus } from "@/types";

const ALLOWED_STATUSES: OrderStatus[] = ["pending", "confirmed", "cancelled"];

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const isAdmin = await verifyAdminRequest();
  if (!isAdmin) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const { id } = await context.params;
  const body = await request.json();
  const status = body.status as OrderStatus;

  if (!ALLOWED_STATUSES.includes(status)) {
    return NextResponse.json({ error: "Estado inválido" }, { status: 400 });
  }

  if (isSupabaseServerConfigured()) {
    const supabase = await createSupabaseServerClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("orders")
        .update({ status })
        .eq("id", id)
        .select("*")
        .single();

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }
      return NextResponse.json({ order: data });
    }
  }

  const db = getDemoDb();
  const idx = db.orders.findIndex((o) => o.id === id);
  if (idx === -1) {
    return NextResponse.json({ error: "Pedido no encontrado" }, { status: 404 });
  }

  db.orders[idx] = {
    ...db.orders[idx],
    status,
    updated_at: new Date().toISOString(),
  };

  return NextResponse.json({ order: db.orders[idx] });
}
