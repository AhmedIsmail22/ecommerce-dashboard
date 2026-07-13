import { apiClient } from "@/services/apiClient";
import type {
  ApiItemResponse,
  ApiListResponse,
  Category,
  CategoryListParams,
} from "./types";
import type { CategoryFormValues } from "./categoriesSchema";

export async function fetchCategories(params: CategoryListParams) {
  const { data } = await apiClient.get<ApiListResponse<Category>>("/categories", {
    params,
  });
  return data;
}

export async function fetchCategory(id: number) {
  const { data } = await apiClient.get<ApiItemResponse<Category>>(
    `/categories/${id}`
  );
  return data.data;
}

function buildFormData(values: CategoryFormValues) {
  const formData = new FormData();
  formData.append("translations[0][locale]", "en");
  formData.append("translations[0][name]", values.name_en);
  formData.append("translations[1][locale]", "ar");
  formData.append("translations[1][name]", values.name_ar);
  if (values.image) {
    formData.append("image", values.image);
  }
  return formData;
}

export async function createCategory(values: CategoryFormValues) {
  const { data } = await apiClient.post<ApiItemResponse<Category>>(
    "/categories",
    buildFormData(values),
    { headers: { "Content-Type": "multipart/form-data" } }
  );
  return data.data;
}

export async function updateCategory(id: number, values: CategoryFormValues) {
  const formData = buildFormData(values);
  // Laravel convention for multipart "PUT" requests via method spoofing.
  formData.append("_method", "PUT");
  const { data } = await apiClient.post<ApiItemResponse<Category>>(
    `/categories/${id}`,
    formData,
    { headers: { "Content-Type": "multipart/form-data" } }
  );
  return data.data;
}

export async function deleteCategory(id: number) {
  await apiClient.delete(`/categories/${id}`);
}