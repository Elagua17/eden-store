import type { AnalyticsEvent, Order, Product } from "@/types";

const NOW = new Date("2027-01-01T15:00:00Z").getTime();
const DAY_MS = 24 * 60 * 60 * 1000;

export const SEED_PRODUCTS: Product[] = [
  // ── Línea Mujer – Top Crop ────────────────────────────────────────────────
  {
    id: "prod-com-jesus",
    slug: "com-jesus",
    name: "COM JESÚS",
    category: "top-crop",
    cuts: ["Top Crop"],
    price: 28500,
    description:
      "Top crop de calce anatómico con estampa minimalista en el frente. Diseñado para uso diario con líneas limpias y caída estructurada.",
    fabric_details:
      "Algodón peinado 24/1 con 4% elastano (220 gsm). Cuello en ribb de alta recuperación y terminación en doble costura.",
    sizes: ["T", "S", "M"],
    colors: ["blanco", "negro", "crudo", "camel"],
    images: [
      {
        url: "/images/prendas/com-jesus-frente.jpg",
        label: "frente",
        alt: "Top Crop COM JESÚS frente",
      },
      {
        url: "/images/prendas/com-jesus-espalda.jpg",
        label: "espalda",
        alt: "Top Crop COM JESÚS espalda",
      },
      {
        url: "/images/prendas/com-jesus-detalle.jpg",
        label: "detalle",
        alt: "Detalle de estampa COM JESÚS",
      },
    ],
    stock: {
      blanco__T: 6,
      blanco__S: 10,
      blanco__M: 8,
      negro__T: 7,
      negro__S: 12,
      negro__M: 9,
      crudo__T: 5,
      crudo__S: 10,
      crudo__M: 7,
      camel__T: 4,
      camel__S: 8,
      camel__M: 6,
    },
    status: "active",
    featured: true,
    created_at: new Date(NOW - 28 * DAY_MS).toISOString(),
    updated_at: new Date(NOW - 2 * DAY_MS).toISOString(),
  },
  {
    id: "prod-passage",
    slug: "passage",
    name: "PASSAGE",
    category: "top-crop",
    cuts: ["Top Crop"],
    price: 29500,
    description:
      "Silueta cropped contemporánea con tipografía editorial sutil. Equilibrio entre minimalismo urbano y confort de segunda piel.",
    fabric_details:
      "Jersey de algodón orgánico 220 gsm con tacto suave pre-lavado. Estampa serigráfica al agua de alta definición.",
    sizes: ["T", "S", "M"],
    colors: ["blanco", "negro", "crudo", "camel"],
    images: [
      {
        url: "/images/prendas/passage-frente.jpg",
        label: "frente",
        alt: "Top Crop PASSAGE frente",
      },
      {
        url: "/images/prendas/passage-espalda.jpg",
        label: "espalda",
        alt: "Top Crop PASSAGE espalda",
      },
      {
        url: "/images/prendas/passage-detalle.jpg",
        label: "detalle",
        alt: "Detalle de estampa PASSAGE",
      },
    ],
    stock: {
      blanco__T: 5,
      blanco__S: 9,
      blanco__M: 8,
      negro__T: 6,
      negro__S: 11,
      negro__M: 10,
      crudo__T: 8,
      crudo__S: 10,
      crudo__M: 6,
      camel__T: 5,
      camel__S: 7,
      camel__M: 6,
    },
    status: "active",
    featured: true,
    created_at: new Date(NOW - 26 * DAY_MS).toISOString(),
    updated_at: new Date(NOW - 3 * DAY_MS).toISOString(),
  },

  // ── Línea Oversize & Clásico ──────────────────────────────────────────────
  {
    id: "prod-arca",
    slug: "arca",
    name: "ARCA",
    category: "oversize-clasico",
    cuts: ["Oversize", "Clásico"],
    price: 38500,
    description:
      "Remera insignia de la cápsula EDÉN. Hombro caído arquitectónico en corte Oversize o silueta recta atemporal en corte Clásico.",
    fabric_details:
      "Jersey pesado 100% algodón peinado 280 gsm. Cuello grueso de 2.8 cm en ribb compacto y pre-encogido industrial.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["crudo", "gris", "camel", "negro", "verde-bosque", "mostaza"],
    images: [
      {
        url: "/images/prendas/arca-frente.jpg",
        label: "frente",
        alt: "Remera ARCA frente",
      },
      {
        url: "/images/prendas/arca-espalda.jpg",
        label: "espalda",
        alt: "Remera ARCA espalda",
      },
      {
        url: "/images/prendas/arca-detalle.jpg",
        label: "detalle",
        alt: "Detalle de estampa ARCA",
      },
    ],
    stock: {
      crudo__S: 6,
      crudo__M: 10,
      crudo__L: 12,
      crudo__XL: 8,
      crudo__XXL: 4,
      negro__S: 8,
      negro__M: 14,
      negro__L: 15,
      negro__XL: 10,
      negro__XXL: 6,
      "verde-bosque__S": 5,
      "verde-bosque__M": 9,
      "verde-bosque__L": 10,
      "verde-bosque__XL": 6,
      "verde-bosque__XXL": 4,
      camel__M: 7,
      camel__L: 8,
      gris__M: 6,
      gris__L: 7,
      mostaza__L: 5,
    },
    status: "active",
    featured: true,
    created_at: new Date(NOW - 25 * DAY_MS).toISOString(),
    updated_at: new Date(NOW - 1 * DAY_MS).toISOString(),
  },
  {
    id: "prod-1-99",
    slug: "1-99",
    name: "1/99",
    category: "oversize-clasico",
    cuts: ["Oversize", "Clásico"],
    price: 39000,
    description:
      "Inspirada en la parábola de la una entre noventa y nueve. Gráfica dorsal editorial y frente limpio de presencia sobria.",
    fabric_details:
      "Algodón 280 gsm de alto gramaje con acabado mate. Serigrafía en relieve sutil que mantiene su forma lavado tras lavado.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["crudo", "gris", "camel", "negro", "verde-bosque", "mostaza"],
    images: [
      {
        url: "/images/prendas/1-99-frente.jpg",
        label: "frente",
        alt: "Remera 1/99 frente",
      },
      {
        url: "/images/prendas/1-99-espalda.jpg",
        label: "espalda",
        alt: "Remera 1/99 espalda",
      },
      {
        url: "/images/prendas/1-99-detalle.jpg",
        label: "detalle",
        alt: "Detalle de estampa 1/99",
      },
    ],
    stock: {
      crudo__S: 7,
      crudo__M: 12,
      crudo__L: 14,
      crudo__XL: 9,
      crudo__XXL: 5,
      negro__S: 6,
      negro__M: 10,
      negro__L: 12,
      negro__XL: 8,
      negro__XXL: 4,
      camel__S: 5,
      camel__M: 8,
      camel__L: 8,
      "verde-bosque__M": 7,
      "verde-bosque__L": 9,
      gris__L: 6,
      mostaza__M: 5,
    },
    status: "active",
    featured: true,
    created_at: new Date(NOW - 24 * DAY_MS).toISOString(),
    updated_at: new Date(NOW - 1 * DAY_MS).toISOString(),
  },
  {
    id: "prod-17-20",
    slug: "17-20",
    name: "17:20",
    category: "oversize-clasico",
    cuts: ["Oversize", "Clásico"],
    price: 38500,
    description:
      "Referencia tipográfica minimalista con balance perfecto entre espacio negativo y estructura pesada.",
    fabric_details:
      "Algodón 100% peinado 280 gsm. Costuras reforzadas en hombros y tapa-costura interior tono sobre tono.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["crudo", "gris", "camel", "negro", "verde-bosque", "mostaza"],
    images: [
      {
        url: "/images/prendas/17-20-frente.jpg",
        label: "frente",
        alt: "Remera 17:20 frente",
      },
      {
        url: "/images/prendas/17-20-espalda.jpg",
        label: "espalda",
        alt: "Remera 17:20 espalda",
      },
      {
        url: "/images/prendas/17-20-detalle.jpg",
        label: "detalle",
        alt: "Detalle de estampa 17:20",
      },
    ],
    stock: {
      camel__S: 6,
      camel__M: 10,
      camel__L: 11,
      camel__XL: 7,
      camel__XXL: 4,
      crudo__M: 9,
      crudo__L: 10,
      negro__S: 7,
      negro__M: 11,
      negro__L: 12,
      negro__XL: 8,
      gris__M: 6,
      "verde-bosque__L": 8,
      mostaza__M: 6,
    },
    status: "active",
    featured: false,
    created_at: new Date(NOW - 22 * DAY_MS).toISOString(),
    updated_at: new Date(NOW - 4 * DAY_MS).toISOString(),
  },
  {
    id: "prod-4h",
    slug: "4h",
    name: "4H",
    category: "oversize-clasico",
    cuts: ["Oversize", "Clásico"],
    price: 37500,
    description:
      "Diseño geométrico sobrio de líneas puras. Pensada para combinar en capas o como pieza protagonista.",
    fabric_details:
      "Jersey heavy cotton 280 gsm con caída rígida elegante y suavizado enzimático.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["crudo", "gris", "camel", "negro", "verde-bosque", "mostaza"],
    images: [
      {
        url: "/images/prendas/4h-frente.jpg",
        label: "frente",
        alt: "Remera 4H frente",
      },
      {
        url: "/images/prendas/4h-espalda.jpg",
        label: "espalda",
        alt: "Remera 4H espalda",
      },
      {
        url: "/images/prendas/4h-detalle.jpg",
        label: "detalle",
        alt: "Detalle de estampa 4H",
      },
    ],
    stock: {
      negro__S: 5,
      negro__M: 9,
      negro__L: 11,
      negro__XL: 7,
      negro__XXL: 4,
      crudo__S: 5,
      crudo__M: 8,
      crudo__L: 10,
      gris__M: 7,
      gris__L: 8,
      camel__L: 6,
      "verde-bosque__M": 6,
      mostaza__L: 5,
    },
    status: "active",
    featured: false,
    created_at: new Date(NOW - 20 * DAY_MS).toISOString(),
    updated_at: new Date(NOW - 4 * DAY_MS).toISOString(),
  },
  {
    id: "prod-maranatha",
    slug: "maranatha",
    name: "MARANATHA",
    category: "oversize-clasico",
    cuts: ["Oversize", "Clásico"],
    price: 41000,
    description:
      "Pieza editorial de fuerte identidad tipográfica en espalda. Contraste limpio sobre tonos tierra y neutros.",
    fabric_details:
      "Algodón heavyweight 280 gsm teñido reactivo para máxima solidez de color. Cuello alto acanalado.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["crudo", "gris", "camel", "negro", "verde-bosque", "mostaza"],
    images: [
      {
        url: "/images/prendas/maranatha-frente.jpg",
        label: "frente",
        alt: "Remera MARANATHA frente",
      },
      {
        url: "/images/prendas/maranatha-espalda.jpg",
        label: "espalda",
        alt: "Remera MARANATHA espalda",
      },
      {
        url: "/images/prendas/maranatha-detalle.jpg",
        label: "detalle",
        alt: "Detalle de estampa MARANATHA",
      },
    ],
    stock: {
      "verde-bosque__S": 6,
      "verde-bosque__M": 12,
      "verde-bosque__L": 14,
      "verde-bosque__XL": 9,
      "verde-bosque__XXL": 5,
      crudo__M: 10,
      crudo__L: 11,
      negro__M: 12,
      negro__L: 13,
      camel__M: 7,
      gris__L: 6,
      mostaza__L: 5,
    },
    status: "active",
    featured: true,
    created_at: new Date(NOW - 18 * DAY_MS).toISOString(),
    updated_at: new Date(NOW - 1 * DAY_MS).toISOString(),
  },
  {
    id: "prod-aguila",
    slug: "aguila",
    name: "ÁGUILA",
    category: "oversize-clasico",
    cuts: ["Oversize", "Clásico"],
    price: 41500,
    description:
      "Ilustración minimalista de trazo fino en espalda con estética contemporánea y presencia serena.",
    fabric_details:
      "Algodón 100% peinado 280 gsm con estampa serigráfica mate de tacto cero.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["crudo", "gris", "camel", "negro", "verde-bosque", "mostaza"],
    images: [
      {
        url: "/images/prendas/aguila-frente.jpg",
        label: "frente",
        alt: "Remera ÁGUILA frente",
      },
      {
        url: "/images/prendas/aguila-espalda.jpg",
        label: "espalda",
        alt: "Remera ÁGUILA espalda",
      },
      {
        url: "/images/prendas/aguila-detalle.jpg",
        label: "detalle",
        alt: "Detalle de estampa ÁGUILA",
      },
    ],
    stock: {
      crudo__S: 5,
      crudo__M: 9,
      crudo__L: 10,
      crudo__XL: 7,
      crudo__XXL: 4,
      negro__M: 10,
      negro__L: 12,
      camel__M: 8,
      camel__L: 9,
      "verde-bosque__L": 7,
      gris__M: 6,
      mostaza__L: 4,
    },
    status: "active",
    featured: false,
    created_at: new Date(NOW - 16 * DAY_MS).toISOString(),
    updated_at: new Date(NOW - 2 * DAY_MS).toISOString(),
  },
  {
    id: "prod-jesus-salva",
    slug: "jesus-salva",
    name: "JESÚS SALVA",
    category: "oversize-clasico",
    cuts: ["Oversize", "Clásico"],
    price: 39500,
    description:
      "Mensaje directo en tipografía neo-grotesca con espaciado editorial. Un básico con declaración atemporal.",
    fabric_details:
      "Algodón 280 gsm de trama cerrada, pre-lavado para evitar encogimiento y deformación.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["crudo", "gris", "camel", "negro", "verde-bosque", "mostaza"],
    images: [
      {
        url: "/images/prendas/jesus-salva-frente.jpg",
        label: "frente",
        alt: "Remera JESÚS SALVA frente",
      },
      {
        url: "/images/prendas/jesus-salva-espalda.jpg",
        label: "espalda",
        alt: "Remera JESÚS SALVA espalda",
      },
      {
        url: "/images/prendas/jesus-salva-detalle.jpg",
        label: "detalle",
        alt: "Detalle de estampa JESÚS SALVA",
      },
    ],
    stock: {
      negro__S: 8,
      negro__M: 14,
      negro__L: 15,
      negro__XL: 10,
      negro__XXL: 6,
      crudo__S: 6,
      crudo__M: 11,
      crudo__L: 12,
      camel__M: 7,
      "verde-bosque__M": 8,
      gris__L: 7,
      mostaza__M: 5,
    },
    status: "active",
    featured: true,
    created_at: new Date(NOW - 14 * DAY_MS).toISOString(),
    updated_at: new Date(NOW - 1 * DAY_MS).toISOString(),
  },
  {
    id: "prod-control",
    slug: "control",
    name: "CONTROL",
    category: "oversize-clasico",
    cuts: ["Oversize", "Clásico"],
    price: 38500,
    description:
      "Estética industrial minimalista con proporciones boxy en corte Oversize y calce limpio en corte Clásico.",
    fabric_details:
      "Jersey heavy 280 gsm 100% algodón. Etiqueta interior estampada sin roce en cuello.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["crudo", "gris", "camel", "negro", "verde-bosque", "mostaza"],
    images: [
      {
        url: "/images/prendas/control-frente.jpg",
        label: "frente",
        alt: "Remera CONTROL frente",
      },
      {
        url: "/images/prendas/control-espalda.jpg",
        label: "espalda",
        alt: "Remera CONTROL espalda",
      },
      {
        url: "/images/prendas/control-detalle.jpg",
        label: "detalle",
        alt: "Detalle de estampa CONTROL",
      },
    ],
    stock: {
      mostaza__S: 5,
      mostaza__M: 8,
      mostaza__L: 9,
      mostaza__XL: 6,
      negro__M: 10,
      negro__L: 11,
      crudo__M: 9,
      gris__S: 5,
      gris__M: 8,
      gris__L: 9,
      camel__L: 7,
      "verde-bosque__M": 6,
    },
    status: "active",
    featured: false,
    created_at: new Date(NOW - 12 * DAY_MS).toISOString(),
    updated_at: new Date(NOW - 2 * DAY_MS).toISOString(),
  },
  {
    id: "prod-dif",
    slug: "dif",
    name: "DIF",
    category: "oversize-clasico",
    cuts: ["Oversize", "Clásico"],
    price: 38000,
    description:
      "Sigla minimalista de estética arquitectónica. Diseñada para destacar desde la sutileza.",
    fabric_details:
      "Algodón peinado 280 gsm con acabado mate y costura reforzada de hombro a hombro.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["crudo", "gris", "camel", "negro", "verde-bosque", "mostaza"],
    images: [
      {
        url: "/images/prendas/dif-frente.jpg",
        label: "frente",
        alt: "Remera DIF frente",
      },
      {
        url: "/images/prendas/dif-espalda.jpg",
        label: "espalda",
        alt: "Remera DIF espalda",
      },
      {
        url: "/images/prendas/dif-detalle.jpg",
        label: "detalle",
        alt: "Detalle de estampa DIF",
      },
    ],
    stock: {
      crudo__S: 6,
      crudo__M: 10,
      crudo__L: 10,
      crudo__XL: 6,
      crudo__XXL: 4,
      gris__M: 8,
      gris__L: 9,
      negro__M: 10,
      negro__L: 11,
      camel__M: 6,
      "verde-bosque__L": 7,
      mostaza__M: 5,
    },
    status: "active",
    featured: false,
    created_at: new Date(NOW - 10 * DAY_MS).toISOString(),
    updated_at: new Date(NOW - 1 * DAY_MS).toISOString(),
  },
];

export function generateSeedOrders(): Order[] {
  const now = Date.now();
  return [
    {
      id: "ord-1001",
      order_code: "EDN-2701",
      customer_name: "Valentina M.",
      customer_note: "Envío a Palermo, CABA",
      items: [
        {
          product_id: "prod-com-jesus",
          product_name: "COM JESÚS",
          slug: "com-jesus",
          category: "top-crop",
          cut: "Top Crop",
          color: "crudo",
          size: "S",
          quantity: 1,
          unit_price: 28500,
        },
        {
          product_id: "prod-arca",
          product_name: "ARCA",
          slug: "arca",
          category: "oversize-clasico",
          cut: "Oversize",
          color: "negro",
          size: "L",
          quantity: 1,
          unit_price: 38500,
        },
      ],
      total_amount: 67000,
      status: "confirmed",
      whatsapp_url: "https://wa.me/5491100000000",
      created_at: new Date(now - 2 * 60 * 60 * 1000).toISOString(),
      updated_at: new Date(now - 90 * 60 * 1000).toISOString(),
    },
    {
      id: "ord-1002",
      order_code: "EDN-2702",
      customer_name: "Mateo R.",
      customer_note: "Retira por showroom",
      items: [
        {
          product_id: "prod-maranatha",
          product_name: "MARANATHA",
          slug: "maranatha",
          category: "oversize-clasico",
          cut: "Oversize",
          color: "verde-bosque",
          size: "L",
          quantity: 2,
          unit_price: 41000,
        },
      ],
      total_amount: 82000,
      status: "pending",
      whatsapp_url: "https://wa.me/5491100000000",
      created_at: new Date(now - 5 * 60 * 60 * 1000).toISOString(),
      updated_at: new Date(now - 5 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "ord-1003",
      order_code: "EDN-2703",
      customer_name: "Sofía L.",
      customer_note: null,
      items: [
        {
          product_id: "prod-passage",
          product_name: "PASSAGE",
          slug: "passage",
          category: "top-crop",
          cut: "Top Crop",
          color: "camel",
          size: "M",
          quantity: 1,
          unit_price: 29500,
        },
      ],
      total_amount: 29500,
      status: "confirmed",
      whatsapp_url: "https://wa.me/5491100000000",
      created_at: new Date(now - 1 * DAY_MS).toISOString(),
      updated_at: new Date(now - 1 * DAY_MS).toISOString(),
    },
    {
      id: "ord-1004",
      order_code: "EDN-2704",
      customer_name: "Lucas G.",
      customer_note: "Consultar envío a Córdoba",
      items: [
        {
          product_id: "prod-1-99",
          product_name: "1/99",
          slug: "1-99",
          category: "oversize-clasico",
          cut: "Oversize",
          color: "crudo",
          size: "XL",
          quantity: 1,
          unit_price: 39000,
        },
        {
          product_id: "prod-jesus-salva",
          product_name: "JESÚS SALVA",
          slug: "jesus-salva",
          category: "oversize-clasico",
          cut: "Clásico",
          color: "negro",
          size: "M",
          quantity: 1,
          unit_price: 39500,
        },
      ],
      total_amount: 78500,
      status: "confirmed",
      whatsapp_url: "https://wa.me/5491100000000",
      created_at: new Date(now - 2 * DAY_MS).toISOString(),
      updated_at: new Date(now - 2 * DAY_MS).toISOString(),
    },
    {
      id: "ord-1005",
      order_code: "EDN-2705",
      customer_name: "Camila P.",
      customer_note: null,
      items: [
        {
          product_id: "prod-control",
          product_name: "CONTROL",
          slug: "control",
          category: "oversize-clasico",
          cut: "Oversize",
          color: "mostaza",
          size: "M",
          quantity: 1,
          unit_price: 38500,
        },
      ],
      total_amount: 38500,
      status: "cancelled",
      whatsapp_url: "https://wa.me/5491100000000",
      created_at: new Date(now - 4 * DAY_MS).toISOString(),
      updated_at: new Date(now - 3 * DAY_MS).toISOString(),
    },
    {
      id: "ord-1006",
      order_code: "EDN-2706",
      customer_name: "Tomás B.",
      customer_note: "Pago por transferencia",
      items: [
        {
          product_id: "prod-aguila",
          product_name: "ÁGUILA",
          slug: "aguila",
          category: "oversize-clasico",
          cut: "Oversize",
          color: "crudo",
          size: "L",
          quantity: 1,
          unit_price: 41500,
        },
        {
          product_id: "prod-17-20",
          product_name: "17:20",
          slug: "17-20",
          category: "oversize-clasico",
          cut: "Clásico",
          color: "camel",
          size: "L",
          quantity: 1,
          unit_price: 38500,
        },
      ],
      total_amount: 80000,
      status: "confirmed",
      whatsapp_url: "https://wa.me/5491100000000",
      created_at: new Date(now - 6 * DAY_MS).toISOString(),
      updated_at: new Date(now - 6 * DAY_MS).toISOString(),
    },
    {
      id: "ord-1007",
      order_code: "EDN-2707",
      customer_name: "Julieta D.",
      customer_note: null,
      items: [
        {
          product_id: "prod-com-jesus",
          product_name: "COM JESÚS",
          slug: "com-jesus",
          category: "top-crop",
          cut: "Top Crop",
          color: "blanco",
          size: "T",
          quantity: 2,
          unit_price: 28500,
        },
      ],
      total_amount: 57000,
      status: "confirmed",
      whatsapp_url: "https://wa.me/5491100000000",
      created_at: new Date(now - 11 * DAY_MS).toISOString(),
      updated_at: new Date(now - 11 * DAY_MS).toISOString(),
    },
    {
      id: "ord-1008",
      order_code: "EDN-2708",
      customer_name: "Nicolás F.",
      customer_note: null,
      items: [
        {
          product_id: "prod-dif",
          product_name: "DIF",
          slug: "dif",
          category: "oversize-clasico",
          cut: "Oversize",
          color: "gris",
          size: "XL",
          quantity: 1,
          unit_price: 38000,
        },
      ],
      total_amount: 38000,
      status: "pending",
      whatsapp_url: "https://wa.me/5491100000000",
      created_at: new Date(now - 16 * DAY_MS).toISOString(),
      updated_at: new Date(now - 16 * DAY_MS).toISOString(),
    },
  ];
}

export function generateSeedAnalytics(): AnalyticsEvent[] {
  const now = Date.now();
  const events: AnalyticsEvent[] = [];
  const popular = [
    SEED_PRODUCTS[2], // ARCA
    SEED_PRODUCTS[6], // MARANATHA
    SEED_PRODUCTS[0], // COM JESÚS
    SEED_PRODUCTS[3], // 1/99
    SEED_PRODUCTS[8], // JESÚS SALVA
    SEED_PRODUCTS[1], // PASSAGE
    SEED_PRODUCTS[7], // ÁGUILA
    SEED_PRODUCTS[4], // 17:20
    SEED_PRODUCTS[5], // 4H
    SEED_PRODUCTS[9], // CONTROL
    SEED_PRODUCTS[10], // DIF
  ];

  const searchTerms = [
    "oversize negro",
    "top crop",
    "arca",
    "maranatha",
    "crudo",
    "verde bosque",
    "1/99",
    "camel",
  ];

  const filterEvents: {
    filter_type: "category" | "size" | "color";
    filter_value: string;
    category?: "top-crop" | "oversize-clasico";
  }[] = [
    { filter_type: "category", filter_value: "Oversize & Clásico", category: "oversize-clasico" },
    { filter_type: "category", filter_value: "Top Crop", category: "top-crop" },
    { filter_type: "size", filter_value: "Talle L" },
    { filter_type: "size", filter_value: "Talle M" },
    { filter_type: "color", filter_value: "Negro" },
    { filter_type: "color", filter_value: "Crudo" },
    { filter_type: "color", filter_value: "Verde Bosque" },
  ];

  // Realistic 60-day series so 7d/30d/this_month comparisons vs previous period work cleanly
  let idx = 1;
  const peakHours = [10, 11, 13, 15, 17, 18, 19, 20, 21, 22];

  for (let d = 59; d >= 0; d--) {
    const baseDate = new Date(now - d * DAY_MS);
    const recentBoost = d < 30 ? 1.18 : 1.0;
    const viewsCount = Math.round((10 + ((d * 7) % 14)) * recentBoost);

    for (let v = 0; v < viewsCount; v++) {
      const ts = new Date(baseDate);
      ts.setHours(peakHours[(d + v) % peakHours.length], (v * 11) % 60, 0, 0);
      events.push({
        id: `evt-pv-${idx++}`,
        event_type: "page_view",
        product_id: null,
        product_name: null,
        category: null,
        size: null,
        color: null,
        metadata: {},
        session_id: `sess-${d}-${v}`,
        path: "/",
        created_at: ts.toISOString(),
      });
    }

    const prodViews = Math.round((6 + ((d * 3) % 8)) * recentBoost);
    for (let p = 0; p < prodViews; p++) {
      const prod = popular[(d + p) % popular.length];
      const ts = new Date(baseDate);
      ts.setHours(peakHours[(d + p + 2) % peakHours.length], (p * 13) % 60, 0, 0);
      events.push({
        id: `evt-prd-${idx++}`,
        event_type: "product_view",
        product_id: prod.id,
        product_name: prod.name,
        category: prod.category,
        size: null,
        color: null,
        metadata: {
          product_id: prod.id,
          product_name: prod.name,
          category: prod.category,
          cut: prod.cuts[0],
          price: prod.price,
        },
        session_id: `sess-${d}-${p}`,
        path: `/producto/${prod.slug}`,
        created_at: ts.toISOString(),
      });
    }

    // Extra views on 4H with very few cart adds to demonstrate the subtle opportunity alert
    if (d < 25) {
      const ts = new Date(baseDate);
      ts.setHours(19, 15, 0, 0);
      events.push({
        id: `evt-prd-opp-${idx++}`,
        event_type: "product_view",
        product_id: SEED_PRODUCTS[5].id,
        product_name: SEED_PRODUCTS[5].name,
        category: SEED_PRODUCTS[5].category,
        size: null,
        color: null,
        metadata: {
          product_id: SEED_PRODUCTS[5].id,
          product_name: SEED_PRODUCTS[5].name,
          category: SEED_PRODUCTS[5].category,
          cut: "Oversize",
          price: SEED_PRODUCTS[5].price,
        },
        session_id: `sess-opp-${d}`,
        path: `/producto/${SEED_PRODUCTS[5].slug}`,
        created_at: ts.toISOString(),
      });
    }

    const cartAdds = 2 + ((d * 5) % 4);
    for (let c = 0; c < cartAdds; c++) {
      // Skip 4H occasionally so its view-to-cart stays low for opportunity alert demo
      const prod = popular[(d + c * 2) % 8];
      const size = prod.sizes[(d + c) % prod.sizes.length];
      const color = prod.colors[(d + c) % prod.colors.length];
      const cut =
        prod.cuts.length > 1
          ? (d + c) % 3 === 0
            ? "Clásico"
            : "Oversize"
          : prod.cuts[0];
      const ts = new Date(baseDate);
      ts.setHours(peakHours[(d + c + 4) % peakHours.length], (c * 17) % 60, 0, 0);

      events.push({
        id: `evt-cart-${idx++}`,
        event_type: "add_to_cart",
        product_id: prod.id,
        product_name: prod.name,
        category: prod.category,
        size,
        color,
        metadata: {
          product_id: prod.id,
          product_name: prod.name,
          category: prod.category,
          size,
          color,
          cut,
          price: prod.price,
        },
        session_id: `sess-${d}-${c}`,
        path: `/producto/${prod.slug}`,
        created_at: ts.toISOString(),
      });

      if ((d + c) % 5 === 0) {
        events.push({
          id: `evt-rem-${idx++}`,
          event_type: "remove_from_cart",
          product_id: prod.id,
          product_name: prod.name,
          category: prod.category,
          size,
          color,
          metadata: {
            product_id: prod.id,
            product_name: prod.name,
            category: prod.category,
            size,
            color,
            cut,
            price: prod.price,
          },
          session_id: `sess-${d}-${c}`,
          path: `/producto/${prod.slug}`,
          created_at: ts.toISOString(),
        });
      }
    }

    // Search & filter events
    if (d % 2 === 0) {
      const term = searchTerms[d % searchTerms.length];
      const ts = new Date(baseDate);
      ts.setHours(18, 30, 0, 0);
      events.push({
        id: `evt-sq-${idx++}`,
        event_type: "search_query",
        product_id: null,
        product_name: null,
        category: null,
        size: null,
        color: null,
        metadata: {
          query: term,
          filter_type: "search",
          filter_value: term,
        },
        session_id: `sess-sq-${d}`,
        path: "/",
        created_at: ts.toISOString(),
      });
    }

    const flt = filterEvents[d % filterEvents.length];
    const tsFlt = new Date(baseDate);
    tsFlt.setHours(20, 10, 0, 0);
    events.push({
      id: `evt-flt-${idx++}`,
      event_type: "search_query",
      product_id: null,
      product_name: null,
      category: flt.category || null,
      size: null,
      color: null,
      metadata: {
        filter_type: flt.filter_type,
        filter_value: flt.filter_value,
      },
      session_id: `sess-flt-${d}`,
      path: "/",
      created_at: tsFlt.toISOString(),
    });

    if (d % 2 === 0 || d < 5) {
      const tsWa = new Date(baseDate);
      tsWa.setHours(peakHours[(d + 6) % peakHours.length], 40, 0, 0);
      events.push({
        id: `evt-wa-${idx++}`,
        event_type: "whatsapp_checkout",
        product_id: null,
        product_name: null,
        category: null,
        size: null,
        color: null,
        metadata: {},
        session_id: `sess-wa-${d}`,
        path: "/checkout",
        created_at: tsWa.toISOString(),
      });
    }
  }

  return events;
}
