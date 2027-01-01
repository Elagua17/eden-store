-- ============================================================================
-- EDÉN. E-Commerce — Esquema SQL para Supabase (PostgreSQL + RLS + Storage)
-- ============================================================================
-- Instrucciones:
-- 1. Ejecutá este archivo completo en Supabase Dashboard -> SQL Editor.
-- 2. Para asignar el rol administrador a tu usuario en Supabase Auth, ejecutá:
--      UPDATE auth.users
--      SET raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
--      WHERE email = 'tu-email-admin@eden.com';
-- 3. Luego ejecutá supabase/seed.sql para cargar el catálogo inicial de EDÉN.
-- ============================================================================

create extension if not exists pgcrypto;

-- ----------------------------------------------------------------------------
-- Trigger para actualizar updated_at automáticamente
-- ----------------------------------------------------------------------------
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

-- ----------------------------------------------------------------------------
-- 1. Tabla: products
-- ----------------------------------------------------------------------------
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  category text not null check (category in ('top-crop', 'oversize-clasico')),
  cuts text[] not null default '{}',
  price numeric(12, 2) not null check (price >= 0),
  description text not null default '',
  fabric_details text not null default '',
  sizes text[] not null default '{}',
  colors text[] not null default '{}',
  -- Array de objetos JSON: [{ "url": "...", "label": "frente" | "espalda" | "detalle", "alt": "..." }]
  images jsonb not null default '[]'::jsonb,
  -- Mapa de stock por combinación "${color}__${size}": { "negro__M": 12, ... }
  stock jsonb not null default '{}'::jsonb,
  status text not null default 'active' check (status in ('active', 'paused', 'sold_out')),
  featured boolean not null default false,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_products_category_status on public.products (category, status);
create index if not exists idx_products_created_at on public.products (created_at desc);

drop trigger if exists trg_products_updated_at on public.products;
create trigger trg_products_updated_at
  before update on public.products
  for each row execute function public.handle_updated_at();

alter table public.products enable row level security;

-- Lectura pública para la tienda (solo prendas activas o agotadas visibles en catálogo)
drop policy if exists "Public can view catalog products" on public.products;
create policy "Public can view catalog products"
  on public.products
  for select
  to anon, authenticated
  using (
    status in ('active', 'sold_out')
    or coalesce((select auth.jwt()) -> 'app_metadata' ->> 'role', '') = 'admin'
  );

-- CRUD exclusivo para administradores (verificado vía app_metadata, nunca user_metadata)
drop policy if exists "Admins can insert products" on public.products;
create policy "Admins can insert products"
  on public.products
  for insert
  to authenticated
  with check (coalesce((select auth.jwt()) -> 'app_metadata' ->> 'role', '') = 'admin');

drop policy if exists "Admins can update products" on public.products;
create policy "Admins can update products"
  on public.products
  for update
  to authenticated
  using (coalesce((select auth.jwt()) -> 'app_metadata' ->> 'role', '') = 'admin')
  with check (coalesce((select auth.jwt()) -> 'app_metadata' ->> 'role', '') = 'admin');

drop policy if exists "Admins can delete products" on public.products;
create policy "Admins can delete products"
  on public.products
  for delete
  to authenticated
  using (coalesce((select auth.jwt()) -> 'app_metadata' ->> 'role', '') = 'admin');

-- ----------------------------------------------------------------------------
-- 2. Tabla: orders (Pedidos iniciados hacia WhatsApp)
-- ----------------------------------------------------------------------------
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_code text not null unique,
  customer_name text,
  customer_note text,
  -- Array de OrderItem JSON
  items jsonb not null default '[]'::jsonb,
  total_amount numeric(12, 2) not null check (total_amount >= 0),
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'cancelled')),
  whatsapp_url text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_orders_created_at on public.orders (created_at desc);
create index if not exists idx_orders_status on public.orders (status);

drop trigger if exists trg_orders_updated_at on public.orders;
create trigger trg_orders_updated_at
  before update on public.orders
  for each row execute function public.handle_updated_at();

alter table public.orders enable row level security;

-- Cualquier visitante puede registrar un intento de pedido al hacer clic en WhatsApp
drop policy if exists "Anyone can create WhatsApp order attempts" on public.orders;
create policy "Anyone can create WhatsApp order attempts"
  on public.orders
  for insert
  to anon, authenticated
  with check (status = 'pending' and total_amount >= 0);

-- Solo administradores pueden consultar, actualizar estado o eliminar pedidos
drop policy if exists "Admins can view orders" on public.orders;
create policy "Admins can view orders"
  on public.orders
  for select
  to authenticated
  using (coalesce((select auth.jwt()) -> 'app_metadata' ->> 'role', '') = 'admin');

drop policy if exists "Admins can update orders" on public.orders;
create policy "Admins can update orders"
  on public.orders
  for update
  to authenticated
  using (coalesce((select auth.jwt()) -> 'app_metadata' ->> 'role', '') = 'admin')
  with check (coalesce((select auth.jwt()) -> 'app_metadata' ->> 'role', '') = 'admin');

drop policy if exists "Admins can delete orders" on public.orders;
create policy "Admins can delete orders"
  on public.orders
  for delete
  to authenticated
  using (coalesce((select auth.jwt()) -> 'app_metadata' ->> 'role', '') = 'admin');

-- ----------------------------------------------------------------------------
-- 3. Tabla: analytics_events (Visitas, vistas de prenda, carrito, búsqueda, WA)
-- ----------------------------------------------------------------------------
create table if not exists public.analytics_events (
  id uuid primary key default gen_random_uuid(),
  event_type text not null check (
    event_type in (
      'page_view',
      'product_view',
      'add_to_cart',
      'remove_from_cart',
      'whatsapp_checkout',
      'search_query'
    )
  ),
  product_id uuid references public.products(id) on delete set null,
  product_name text,
  category text check (category is null or category in ('top-crop', 'oversize-clasico')),
  size text,
  color text,
  metadata jsonb not null default '{}'::jsonb,
  session_id text,
  path text,
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_analytics_created_at on public.analytics_events (created_at desc);
create index if not exists idx_analytics_type_created on public.analytics_events (event_type, created_at desc);
create index if not exists idx_analytics_product_id on public.analytics_events (product_id);
create index if not exists idx_analytics_metadata on public.analytics_events using gin (metadata);

alter table public.analytics_events enable row level security;

-- Visitantes pueden registrar eventos de navegación/conversión
drop policy if exists "Anyone can insert analytics events" on public.analytics_events;
create policy "Anyone can insert analytics events"
  on public.analytics_events
  for insert
  to anon, authenticated
  with check (true);

-- Solo administradores pueden leer métricas
drop policy if exists "Admins can view analytics events" on public.analytics_events;
create policy "Admins can view analytics events"
  on public.analytics_events
  for select
  to authenticated
  using (coalesce((select auth.jwt()) -> 'app_metadata' ->> 'role', '') = 'admin');

-- ----------------------------------------------------------------------------
-- 4. Supabase Storage: Bucket 'product-images' y Políticas de Acceso
-- ----------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'product-images',
  'product-images',
  true,
  5242880, -- 5 MB
  array['image/jpeg', 'image/png', 'image/webp', 'image/avif']
)
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- Lectura pública de imágenes de productos
drop policy if exists "Public can read product images" on storage.objects;
create policy "Public can read product images"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'product-images');

-- Subida, actualización (upsert requiere INSERT + SELECT + UPDATE) y borrado para admins
drop policy if exists "Admins can upload product images" on storage.objects;
create policy "Admins can upload product images"
  on storage.objects
  for insert
  to authenticated
  with check (
    bucket_id = 'product-images'
    and coalesce((select auth.jwt()) -> 'app_metadata' ->> 'role', '') = 'admin'
  );

drop policy if exists "Admins can update product images" on storage.objects;
create policy "Admins can update product images"
  on storage.objects
  for update
  to authenticated
  using (
    bucket_id = 'product-images'
    and coalesce((select auth.jwt()) -> 'app_metadata' ->> 'role', '') = 'admin'
  )
  with check (
    bucket_id = 'product-images'
    and coalesce((select auth.jwt()) -> 'app_metadata' ->> 'role', '') = 'admin'
  );

drop policy if exists "Admins can delete product images" on storage.objects;
create policy "Admins can delete product images"
  on storage.objects
  for delete
  to authenticated
  using (
    bucket_id = 'product-images'
    and coalesce((select auth.jwt()) -> 'app_metadata' ->> 'role', '') = 'admin'
  );
