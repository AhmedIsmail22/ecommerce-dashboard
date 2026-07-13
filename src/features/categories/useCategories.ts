import { useQuery } from "@tanstack/react-query";
import { fetchCategories } from "./categoriesService";
import type { CategoryListParams } from "./types";

export function useCategories(params: CategoryListParams) {
  const { data, isLoading, isFetching, isError, error } = useQuery({
    queryKey: ["categories", params],
    queryFn: () => fetchCategories(params),
    placeholderData: (previous) => previous, // keep table stable while paginating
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