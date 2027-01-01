import { NextRequest, NextResponse } from "next/server";
import { verifyAdminRequest } from "@/lib/data";
import { getDemoDb } from "@/lib/demo-db";
import {
  createSupabaseServerClient,
  isSupabaseServerConfigured,
} from "@/lib/supabase/server";
import { buildWhatsAppOrderUrl } from "@/lib/whatsapp";
import type { CartItem, Order, OrderItem } from "@/types";

export async function GET() {
  const isAdmin = await verifyAdminRequest();
  if (!isAdmin) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  if (isSupabaseServerConfigured()) {
    const supabase = await createSupabaseServerClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("orders")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(100);

      if (!error && data) {
        return NextResponse.json({ orders: data });
      }
    }
  }

  const db = getDemoDb();
  return NextResponse.json({ orders: db.orders });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const items: CartItem[] = Array.isArray(body.items) ? body.items : [];

  if (items.length === 0) {
    return NextResponse.json(
      { error: "El carrito está vacío" },
      { status: 400 }
    );
  }

  const orderCode = `EDN-${Math.floor(1000 + Math.random() * 9000)}`;
  const totalAmount = items.reduce(
    (sum, item) => sum + Number(item.unit_price) * Number(item.quantity),
    0
  );

  const customerName = body.customerName ? String(body.customerName).trim() : null;
  const customerNote = body.customerNote ? String(body.customerNote).trim() : null;

  const whatsappUrl = buildWhatsAppOrderUrl({
    orderCode,
    items,
    total: totalAmount,
    customerName: customerName || undefined,
    customerNote: customerNote || undefined,
  });

  const orderItems: OrderItem[] = items.map((item) => ({
    product_id: item.product_id,
    product_name: item.name,
    slug: item.slug,
    category: item.category,
    cut: item.cut,
    color: item.color,
    size: item.size,
    quantity: item.quantity,
    unit_price: item.unit_price,
    image_url: item.image_url,
  }));

  const now = new Date().toISOString();

  if (isSupabaseServerConfigured()) {
    const supabase = await createSupabaseServerClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("orders")
        .insert({
          order_code: orderCode,
          customer_name: customerName,
          customer_note: customerNote,
          items: orderItems,
          total_amount: totalAmount,
          status: "pending",
          whatsapp_url: whatsappUrl,
        })
        .select("*")
        .single();

      await supabase.from("analytics_events").insert({
        event_type: "whatsapp_checkout",
        path: "/checkout",
        session_id: body.sessionId || null,
      });

      if (!error && data) {
        return NextResponse.json(
          { order: data, whatsapp_url: whatsappUrl },
          { status: 201 }
        );
      }
    }
  }

  const db = getDemoDb();
  const newOrder: Order = {
    id: `ord-${Date.now()}`,
    order_code: orderCode,
    customer_name: customerName,
    customer_note: customerNote,
    items: orderItems,
    total_amount: totalAmount,
    status: "pending",
    whatsapp_url: whatsappUrl,
    created_at: now,
    updated_at: now,
  };

  db.orders.unshift(newOrder);
  db.analytics.unshift({
    id: `evt-wa-${Date.now()}`,
    event_type: "whatsapp_checkout",
    product_id: null,
    product_name: null,
    category: null,
    size: null,
    color: null,
    session_id: body.sessionId || null,
    path: "/checkout",
    created_at: now,
  });

  return NextResponse.json(
    { order: newOrder, whatsapp_url: whatsappUrl },
    { status: 201 }
  );
}
