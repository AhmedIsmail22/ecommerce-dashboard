import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import {
  createProduct,
  deleteProduct,
  updateProduct,
  createProductVariant,
  updateProductVariant,
  deleteProductVariant,
} from "./productsService";
import type { ProductFormValues, ProductVariantFormValues } from "./productsService";

export function useCreateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (values: ProductFormValues) => createProduct(values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      toast.success("تم إنشاء المنتج بنجاح");
    },
    onError: (error: Error) => toast.error(error.message || "فشل إنشاء المنتج"),
  });
}

export function useUpdateProduct(id: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (values: ProductFormValues) => updateProduct(id, values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({ queryKey: ["products", id] });
      toast.success("تم تحديث المنتج بنجاح");
    },
    onError: (error: Error) => toast.error(error.message || "فشل تحديث المنتج"),
  });
}

export function useDeleteProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => deleteProduct(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      toast.success("تم حذف المنتج");
    },
    onError: (error: Error) => toast.error(error.message || "فشل حذف المنتج"),
  });
}

// ── Variant Mutations ─────────────────────────────────────

export function useCreateVariant(productId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (values: ProductVariantFormValues) =>
      createProductVariant(productId, values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products", productId] });
      queryClient.invalidateQueries({ queryKey: ["products"] });
      toast.success("تم إنشاء المتغير بنجاح");
    },
    onError: (error: Error) => toast.error(error.message || "فشل إنشاء المتغير"),
  });
}

export function useUpdateVariant(productId: number, variantId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (values: ProductVariantFormValues) =>
      updateProductVariant(productId, variantId, values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products", productId] });
      queryClient.invalidateQueries({ queryKey: ["products"] });
      toast.success("تم تحديث المتغير بنجاح");
    },
    onError: (error: Error) => toast.error(error.message || "فشل تحديث المتغير"),
  });
}

export function useDeleteVariant(productId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (variantId: number) =>
      deleteProductVariant(productId, variantId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products", productId] });
      queryClient.invalidateQueries({ queryKey: ["products"] });
      toast.success("تم حذف المتغير");
    },
    onError: (error: Error) => toast.error(error.message || "فشل حذف المتغير"),
  });
}
