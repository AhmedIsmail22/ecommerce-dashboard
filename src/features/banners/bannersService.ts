import { apiClient } from "@/services/apiClient";
import type {
  ApiItemResponse,
  ApiListResponse,
  Banner,
  BannerListParams,
  ReorderPayload,
} from "./types";
import type { BannerFormValues } from "./bannersSchema";

export async function fetchBanners(params: BannerListParams) {
  const { data } = await apiClient.get<ApiListResponse<Banner>>("/banners", { params });
  return data;
}

export async function fetchBanner(id: number) {
  const { data } = await apiClient.get<ApiItemResponse<Banner>>(`/banners/${id}`);
  return data.data;
}

function appendBilingual(
  formData: FormData,
  key: "titles" | "subtitles" | "button_texts",
  value?: { ar?: string; en?: string }
) {
  if (!value) return;
  const arFilled = !!value.ar;
  const enFilled = !!value.en;
  // titles is always required both; subtitles/button_texts only sent if at least one is filled
  if (key === "titles" || arFilled || enFilled) {
    formData.append(`${key}[ar]`, value.ar ?? "");
    formData.append(`${key}[en]`, value.en ?? "");
  }
}

function buildFormData(values: BannerFormValues) {
  const formData = new FormData();

  appendBilingual(formData, "titles", values.titles);
  appendBilingual(formData, "subtitles", values.subtitles);
  appendBilingual(formData, "button_texts", values.button_texts);

  if (values.button_url) formData.append("button_url", values.button_url);
  if (values.sort_order !== undefined) formData.append("sort_order", String(values.sort_order));
  formData.append("is_active", values.is_active ? "1" : "0");
  if (values.starts_at) formData.append("starts_at", values.starts_at);
  if (values.ends_at) formData.append("ends_at", values.ends_at);

  if (values.images?.ar instanceof File) formData.append("images[ar]", values.images.ar);
  if (values.images?.en instanceof File) formData.append("images[en]", values.images.en);
  if (values.mobile_images?.ar instanceof File)
    formData.append("mobile_images[ar]", values.mobile_images.ar);
  if (values.mobile_images?.en instanceof File)
    formData.append("mobile_images[en]", values.mobile_images.en);

  return formData;
}

export async function createBanner(values: BannerFormValues) {
  const { data } = await apiClient.post<ApiItemResponse<Banner>>("/banners", buildFormData(values), {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
}

export async function updateBanner(id: number, values: BannerFormValues) {
  const formData = buildFormData(values);
  formData.append("_method", "PUT");
  const { data } = await apiClient.post<ApiItemResponse<Banner>>(`/banners/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
}

export async function deleteBanner(id: number) {
  const { data } = await apiClient.delete(`/banners/${id}`);
  return data;
}

export async function toggleBannerStatus(id: number) {
  const { data } = await apiClient.patch<ApiItemResponse<{ id: number; is_active: boolean }>>(
    `/banners/${id}/toggle-status`
  );
  return data;
}

export async function reorderBanners(payload: ReorderPayload) {
  const { data } = await apiClient.patch("/banners/reorder", payload, {
    headers: { "Content-Type": "application/json" },
  });
  return data;
}