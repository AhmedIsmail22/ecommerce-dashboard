import { apiClient } from "@/services/apiClient";
import type {
  ApiItemResponse,
  ApiListResponse,
  Attribute,
  AttributeListParams,
  AttributeValue,
} from "./types";

export type AttributeFormValues = {
  name_en: string;
  name_ar: string;
};

export type AttributeValueFormValues = {
  value_en: string;
  value_ar: string;
};

// ── Attributes ──

export async function fetchAttributes(params: AttributeListParams) {
  const { data } = await apiClient.get<ApiListResponse<Attribute>>("/attributes", {
    params,
  });
  return data;
}

export async function fetchAttribute(id: number) {
  const { data } = await apiClient.get<ApiItemResponse<Attribute>>(
    `/attributes/${id}`
  );
  return data.data;
}

function buildAttributeFormData(values: AttributeFormValues) {
  const formData = new FormData();
  formData.append("translations[0][locale]", "en");
  formData.append("translations[0][name]", values.name_en);
  formData.append("translations[1][locale]", "ar");
  formData.append("translations[1][name]", values.name_ar);
  return formData;
}

export async function createAttribute(values: AttributeFormValues) {
  const { data } = await apiClient.post<ApiItemResponse<Attribute>>(
    "/attributes",
    buildAttributeFormData(values),
    { headers: { "Content-Type": "multipart/form-data" } }
  );
  return data.data;
}

export async function updateAttribute(id: number, values: AttributeFormValues) {
  const formData = buildAttributeFormData(values);
  formData.append("_method", "PUT");
  const { data } = await apiClient.post<ApiItemResponse<Attribute>>(
    `/attributes/${id}`,
    formData,
    { headers: { "Content-Type": "multipart/form-data" } }
  );
  return data.data;
}

export async function deleteAttribute(id: number) {
  await apiClient.delete(`/attributes/${id}`);
}

// ── Attribute Values ──

export async function fetchAttributeValues(attributeId: number) {
  const { data } = await apiClient.get<ApiListResponse<AttributeValue>>(
    `/attributes/${attributeId}/values`
  );
  return data;
}

function buildValueFormData(values: AttributeValueFormValues) {
  const formData = new FormData();
  formData.append("translations[0][locale]", "en");
  formData.append("translations[0][value]", values.value_en);
  formData.append("translations[1][locale]", "ar");
  formData.append("translations[1][value]", values.value_ar);
  return formData;
}

export async function createAttributeValue(
  attributeId: number,
  values: AttributeValueFormValues
) {
  const { data } = await apiClient.post<ApiItemResponse<AttributeValue>>(
    `/attributes/${attributeId}/values`,
    buildValueFormData(values),
    { headers: { "Content-Type": "multipart/form-data" } }
  );
  return data.data;
}

export async function updateAttributeValue(
  attributeId: number,
  valueId: number,
  values: AttributeValueFormValues
) {
  const formData = buildValueFormData(values);
  formData.append("_method", "PUT");
  const { data } = await apiClient.post<ApiItemResponse<AttributeValue>>(
    `/attributes/${attributeId}/values/${valueId}`,
    formData,
    { headers: { "Content-Type": "multipart/form-data" } }
  );
  return data.data;
}

export async function deleteAttributeValue(
  attributeId: number,
  valueId: number
) {
  await apiClient.delete(`/attributes/${attributeId}/values/${valueId}`);
}
