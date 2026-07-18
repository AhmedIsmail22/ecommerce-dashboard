import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import {
  createAttribute,
  deleteAttribute,
  updateAttribute,
  createAttributeValue,
  updateAttributeValue,
  deleteAttributeValue,
} from "./attributesService";
import type { AttributeFormValues, AttributeValueFormValues } from "./attributesService";

// ── Attribute Mutations ──

export function useCreateAttribute() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (values: AttributeFormValues) => createAttribute(values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["attributes"] });
      toast.success("تم إنشاء الصفة بنجاح");
    },
    onError: (error: Error) => toast.error(error.message || "فشل إنشاء الصفة"),
  });
}

export function useUpdateAttribute(id: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (values: AttributeFormValues) => updateAttribute(id, values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["attributes"] });
      queryClient.invalidateQueries({ queryKey: ["attributes", id] });
      toast.success("تم تحديث الصفة بنجاح");
    },
    onError: (error: Error) => toast.error(error.message || "فشل تحديث الصفة"),
  });
}

export function useDeleteAttribute() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => deleteAttribute(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["attributes"] });
      toast.success("تم حذف الصفة");
    },
    onError: (error: Error) => toast.error(error.message || "فشل حذف الصفة"),
  });
}

// ── Attribute Value Mutations ──

export function useCreateAttributeValue(attributeId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (values: AttributeValueFormValues) =>
      createAttributeValue(attributeId, values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["attributeValues", attributeId] });
      queryClient.invalidateQueries({ queryKey: ["attributes"] });
      queryClient.invalidateQueries({ queryKey: ["attributes", attributeId] });
      toast.success("تم إنشاء القيمة بنجاح");
    },
    onError: (error: Error) => toast.error(error.message || "فشل إنشاء القيمة"),
  });
}

export function useUpdateAttributeValue(
  attributeId: number,
  valueId: number
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (values: AttributeValueFormValues) =>
      updateAttributeValue(attributeId, valueId, values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["attributeValues", attributeId] });
      queryClient.invalidateQueries({ queryKey: ["attributes"] });
      queryClient.invalidateQueries({ queryKey: ["attributes", attributeId] });
      toast.success("تم تحديث القيمة بنجاح");
    },
    onError: (error: Error) => toast.error(error.message || "فشل تحديث القيمة"),
  });
}

export function useDeleteAttributeValue(attributeId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (valueId: number) => deleteAttributeValue(attributeId, valueId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["attributeValues", attributeId] });
      queryClient.invalidateQueries({ queryKey: ["attributes"] });
      toast.success("تم حذف القيمة");
    },
    onError: (error: Error) => toast.error(error.message || "فشل حذف القيمة"),
  });
}
