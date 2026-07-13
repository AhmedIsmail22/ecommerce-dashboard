import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  createCategory,
  deleteCategory,
  updateCategory,
} from "./categoriesService";
import type { CategoryFormValues } from "./categoriesSchema";

export function useCreateCategory() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (values: CategoryFormValues) => createCategory(values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      toast.success("تم إنشاء الفئة بنجاح");
      navigate("/categories");
    },
    onError: (error: Error) => toast.error(error.message || "فشل إنشاء الفئة"),
  });
}

export function useUpdateCategory(id: number) {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (values: CategoryFormValues) => updateCategory(id, values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      toast.success("تم تحديث الفئة بنجاح");
      navigate("/categories");
    },
    onError: (error: Error) => toast.error(error.message || "فشل تحديث الفئة"),
  });
}

export function useDeleteCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => deleteCategory(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      toast.success("تم حذف الفئة");
    },
    onError: (error: Error) => toast.error(error.message || "فشل حذف الفئة"),
  });
}