export interface BannerTranslation {
  locale: "ar" | "en";
  title: string;
  subtitle: string | null;
  button_text: string | null;
}

export type Banner = {
  id: number;
  // current-locale resolved values — fine for read-only display (list page, delete confirm, etc.)
  title: string | null;
  subtitle: string | null;
  button_text: string | null;

  // full per-locale data — use THIS to populate the edit form
  translations: BannerTranslation[];

  image_url_ar: string | null;
  image_url_en: string | null;
  mobile_image_url_ar: string | null;
  mobile_image_url_en: string | null;

  button_url: string | null;
  sort_order: number;
  is_active: boolean;
  starts_at: string | null;
  ends_at: string | null;
  created_at?: string;
  updated_at?: string;
};

export type BannerListParams = {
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

export type ReorderPayload = {
  banners: { id: number; sort_order: number }[];
};