import { useQuery } from "@tanstack/react-query";
import { fetchCategories } from "./categoriesService";
import type { CategoryListParams } from "./types";

export function useCategories(params: CategoryListParams) {
  const { data, isLoading, isFetching, isError, error } = useQuery({
    queryKey: ["categories", params],
    queryFn: () => fetchCategories(params),
    placeholderData: (previous) => previous,
    
    staleTime: 15 * 60 * 1000, // البيانات تظل "Fresh" لمدة 15 دقيقة وبالتالي لن يتنادى السيرفر نهائياً عند تغيير اللغة
    gcTime: 20 * 60 * 1000,    // الاحتفاظ بالكاش في الذاكرة الميتة
  });

  return {
    categories: data?.data ?? [],
    meta: data?.meta,
    isLoading,
    isFetching,
    isError,
    error: error as Error | null,
  };
}