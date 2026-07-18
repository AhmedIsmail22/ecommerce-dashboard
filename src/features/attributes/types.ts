export type Locale = "en" | "ar";

export type AttributeTranslation = {
  locale: Locale;
  name: string;
};

export type AttributeValueTranslation = {
  locale: Locale;
  value: string;
};

export type AttributeValue = {
  id: number;
  value: string;
  attribute_id: number;
  translations?: AttributeValueTranslation[];
};

export type Attribute = {
  id: number;
  name: string;
  translations?: AttributeTranslation[];
  values?: AttributeValue[];
};

export type AttributeListParams = {
  search?: string;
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
