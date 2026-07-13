import { useQuery } from "@tanstack/react-query";
import { fetchProduct } from "./productsService";

export function useProduct(id?: number) {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["products", id],
    queryFn: () => fetchProduct(id!),
    enabled: id !== undefined,
  });

  return { product: data, isLoading, isError };
}
