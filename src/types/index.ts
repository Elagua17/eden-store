export type ProductCategory = "top-crop" | "oversize-clasico";

export type ProductCut = "Top Crop" | "Oversize" | "Clásico";

export type ProductStatus = "active" | "paused" | "sold_out";

export type ColorKey =
  | "blanco"
  | "negro"
  | "crudo"
  | "camel"
  | "gris"
  | "verde-bosque"
  | "mostaza";

export type SizeKey = "T" | "S" | "M" | "L" | "XL" | "XXL";

export type ImageRole = "frente" | "espalda" | "detalle";

export interface ProductImage {
  url: string;
  label: ImageRole;
  alt?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  cuts: ProductCut[];
  price: number;
  description: string;
  fabric_details: string;
  sizes: SizeKey[];
  colors: ColorKey[];
  images: ProductImage[];
  /** Stock keyed by `${color}__${size}` */
  stock: Record<string, number>;
  status: ProductStatus;
  featured: boolean;
  created_at: string;
  updated_at: string;
}

export interface CartItem {
  key: string; // product_id__cut__color__size
  product_id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  cut: ProductCut;
  color: ColorKey;
  size: SizeKey;
  unit_price: number;
  quantity: number;
  image_url: string;
}

export type OrderStatus = "pending" | "confirmed" | "cancelled";

export interface OrderItem {
  product_id: string;
  product_name: string;
  slug: string;
  category: ProductCategory;
  cut: ProductCut;
  color: ColorKey;
  size: SizeKey;
  quantity: number;
  unit_price: number;
  image_url?: string;
}

export interface Order {
  id: string;
  order_code: string;
  customer_name: string | null;
  customer_note: string | null;
  items: OrderItem[];
  total_amount: number;
  status: OrderStatus;
  whatsapp_url: string | null;
  created_at: string;
  updated_at: string;
}

export type AnalyticsEventType =
  | "page_view"
  | "product_view"
  | "add_to_cart"
  | "remove_from_cart"
  | "whatsapp_checkout"
  | "search_query";

export interface AnalyticsMetadata {
  product_id?: string | null;
  product_name?: string | null;
  category?: ProductCategory | null;
  size?: SizeKey | null;
  color?: ColorKey | null;
  cut?: ProductCut | null;
  price?: number | null;
  query?: string | null;
  filter_type?: "category" | "size" | "color" | "search" | null;
  filter_value?: string | null;
}

export interface AnalyticsEvent {
  id: string;
  event_type: AnalyticsEventType;
  product_id: string | null;
  product_name: string | null;
  category: ProductCategory | null;
  size: SizeKey | null;
  color: ColorKey | null;
  metadata?: AnalyticsMetadata;
  session_id: string | null;
  path: string | null;
  created_at: string;
}

export type DateRangeKey =
  | "today"
  | "7d"
  | "30d"
  | "this_month"
  | "all"
  | "custom";
