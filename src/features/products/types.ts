export type Locale = "en" | "ar";

export type ProductTranslation = {
  locale: Locale;
  name: string;
  description?: string;
};

export type ProductVariant = {
  id: number;
  name: string;
  sku: string;
  price: number;
  stock: number;
  status: "active" | "inactive";
  translations?: ProductTranslation[];
};

export type Product = {
  id: number;
  name: string;
  slug: string;
  base_price: number;
  stock: number;
  status: "active" | "inactive";
  images: { id: number; url: string; sort_order: number }[];
  categories: { id: number; name: string }[];
  variants?: ProductVariant[];
  translations?: ProductTranslation[];
};

export type ProductListParams = {
  search?: string;
  status?: "active" | "inactive" | "";
  category_id?: number;
  per_page?: number;
  page?: number;
};

export type ApiListResponse<T> = {
  success: boolean;
  message: string;
  data: T[];
  meta?: {
    current_page: number;
    last_page: number;
    total: number;
    per_page: number;
  };
};

export type ApiItemResponse<T> = {
  success: boolean;
  message: string;
  data: T;
};
