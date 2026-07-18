import { apiClient } from "@/services/apiClient";
import type {
  ApiItemResponse,
  ApiListResponse,
  Product,
  ProductListParams,
  ProductVariant,
} from "./types";

export type ProductFormValues = {
  name_en: string;
  name_ar: string;
  description_en?: string;
  description_ar?: string;
  price: number;
  category_id: number | null; // 1. تعديل الحقل هنا ليكون معرّف رقمي فردي مباشرة
  images: File[];
  existing_image_ids?: number[];
  status: "active" | "inactive";
};

export type ProductVariantFormValues = {
  name_en: string;
  name_ar: string;
  sku: string;
  price: number;
  stock: number;
  status: "active" | "inactive";
};

export async function fetchProducts(params: ProductListParams) {
  const { data } = await apiClient.get<ApiListResponse<Product>>("/products", {
    params,
  });
  return data;
}

export async function fetchProduct(id: number) {
  const { data } = await apiClient.get<ApiItemResponse<Product>>(
    `/products/${id}`
  );
  return data.data;
}

function buildProductFormData(values: ProductFormValues) {
  const formData = new FormData();
  formData.append("translations[0][locale]", "en");
  formData.append("translations[0][name]", values.name_en);
  if (values.description_en) {
    formData.append("translations[0][description]", values.description_en);
  }
  formData.append("translations[1][locale]", "ar");
  formData.append("translations[1][name]", values.name_ar);
  if (values.description_ar) {
    formData.append("translations[1][description]", values.description_ar);
  }
  formData.append("price", String(values.price));
  
  // ملحوظة: إذا كان الباك-إند يستقبل حالة النشاط كـ Boolean (بناءً على response: is_active)
  // يمكنك تمريرها كـ 1 أو 0، أو تركها string "active" إذا كان الـ Controller يتعامل معها كذلك.
  // هنا قمت بتحويلها لـ 1 و 0 لتتوافق مع الـ is_active المتوقع في لارافل عادةً:
  formData.append("is_active", values.status === "active" ? "1" : "0");
  
  // 2. إرسال الـ category_id الفردي بشكل صحيح بعد تعريفه في الـ Type فوق
  if (values.category_id !== null) {
    formData.append("category_id", String(values.category_id));
  }
  
  values.images.forEach((file) => {
    formData.append("images[]", file);
  });
  if (values.existing_image_ids) {
    values.existing_image_ids.forEach((id) => {
      formData.append("existing_image_ids[]", String(id));
    });
  }
  return formData;
}

export async function createProduct(values: ProductFormValues) {
  const { data } = await apiClient.post<ApiItemResponse<Product>>(
    "/products",
    buildProductFormData(values),
    { headers: { "Content-Type": "multipart/form-data" } }
  );
  return data.data;
}

export async function updateProduct(id: number, values: ProductFormValues) {
  const formData = buildProductFormData(values);
  formData.append("_method", "PUT");
  const { data } = await apiClient.post<ApiItemResponse<Product>>(
    `/products/${id}`,
    formData,
    { headers: { "Content-Type": "multipart/form-data" } }
  );
  return data.data;
}

export async function deleteProduct(id: number) {
  await apiClient.delete(`/products/${id}`);
}

// ── Variants ──────────────────────────────────────────────

export async function fetchProductVariants(productId: number) {
  const { data } = await apiClient.get<ApiListResponse<ProductVariant>>(
    `/products/${productId}/variants`
  );
  return data;
}

export async function fetchProductVariant(
  productId: number,
  variantId: number
) {
  const { data } = await apiClient.get<ApiItemResponse<ProductVariant>>(
    `/products/${productId}/variants/${variantId}`
  );
  return data.data;
}

export async function createProductVariant(
  productId: number,
  values: ProductVariantFormValues
) {
  const formData = new FormData();
  formData.append("translations[0][locale]", "en");
  formData.append("translations[0][name]", values.name_en);
  formData.append("translations[1][locale]", "ar");
  formData.append("translations[1][name]", values.name_ar);
  formData.append("sku", values.sku);
  formData.append("price", String(values.price));
  formData.append("stock", String(values.stock));
  formData.append("is_active", values.status === "active" ? "1" : "0");

  const { data } = await apiClient.post<ApiItemResponse<ProductVariant>>(
    `/products/${productId}/variants`,
    formData,
    { headers: { "Content-Type": "multipart/form-data" } }
  );
  return data.data;
}

export async function updateProductVariant(
  productId: number,
  variantId: number,
  values: ProductVariantFormValues
) {
  const formData = new FormData();
  formData.append("translations[0][locale]", "en");
  formData.append("translations[0][name]", values.name_en);
  formData.append("translations[1][locale]", "ar");
  formData.append("translations[1][name]", values.name_ar);
  formData.append("sku", values.sku);
  formData.append("price", String(values.price));
  formData.append("stock", String(values.stock));
  formData.append("is_active", values.status === "active" ? "1" : "0");
  formData.append("_method", "PUT");

  const { data } = await apiClient.post<ApiItemResponse<ProductVariant>>(
    `/products/${productId}/variants/${variantId}`,
    formData,
    { headers: { "Content-Type": "multipart/form-data" } }
  );
  return data.data;
}

export async function deleteProductVariant(
  productId: number,
  variantId: number
) {
  await apiClient.delete(`/products/${productId}/variants/${variantId}`);
}