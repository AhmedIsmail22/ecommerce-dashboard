import { useQuery } from "@tanstack/react-query";
import { fetchCategory } from "./categoriesService";

export function useCategory(id?: number) {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["categories", id],
    queryFn: () => fetchCategory(id!),
    enabled: id !== undefined,
  });

  return { category: data, isLoading, isError };
}