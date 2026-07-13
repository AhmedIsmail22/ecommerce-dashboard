import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "./productsService";
import type { ProductListParams } from "./types";

export function useProducts(params: ProductListParams) {
  const { data, isLoading, isFetching, isError, error } = useQuery({
    queryKey: ["products", params],
    queryFn: () => fetchProducts(params),
    placeholderData: (previous) => previous,
    staleTime: 15 * 60 * 1000,
    gcTime: 20 * 60 * 1000,
  });

  return {
    products: data?.data ?? [],
    meta: data?.meta,
    isLoading,
    isFetching,
    isError,
    error: error as Error | null,
  };
}
