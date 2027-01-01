# EDÉN. — E-Commerce Minimalista & Panel Admin

Aplicación web completa para la marca de indumentaria **EDÉN.** construida con Next.js (App Router), React, TypeScript, Tailwind CSS, Framer Motion, Supabase y Recharts.

## Inicio Rápido

```bash
npm install
npm run dev
```

Abrí `http://localhost:3000`. Sin configurar `.env.local`, la aplicación funciona en **Modo Demo Local** con el catálogo real de EDÉN. (11 prendas), carrito con checkout a WhatsApp y panel `/admin` completo (`admin@eden.com` / `eden2027`).

## Configuración de Supabase (Producción)

1. Copiá `.env.example` a `.env.local` y completá:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_WHATSAPP_NUMBER` (ej. `5491122334455`)
2. En **Supabase Dashboard → SQL Editor**, ejecutá:
   - `supabase/schema.sql` (crea tablas `products`, `orders`, `analytics_events`, políticas RLS y bucket `product-images`).
   - `supabase/seed.sql` (precarga las 11 prendas iniciales de EDÉN.).
3. Creá un usuario en **Authentication → Users** y asignale rol administrador en `raw_app_meta_data`:

```sql
UPDATE auth.users
SET raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
WHERE email = 'tu-email-admin@eden.com';
```
