export type Locale = "en" | "ar";

export type CategoryTranslation = {
  locale: Locale;
  name: string;
};

export type Category = {
  id: number;
  name: string;
  image_url: string;
  status: "active" | "inactive";
  parent_id: number | null;
  translations?: CategoryTranslation[];
};

export type CategoryListParams = {
  search?: string;
  status?: "active" | "inactive" | "";
  parent_id?: number;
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