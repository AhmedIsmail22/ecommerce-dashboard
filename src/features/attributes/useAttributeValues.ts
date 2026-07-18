import { useQuery } from "@tanstack/react-query";
import { fetchAttributeValues } from "./attributesService";

export function useAttributeValues(attributeId?: number) {
  const { data, isLoading, isFetching, isError, error } = useQuery({
    queryKey: ["attributeValues", attributeId],
    queryFn: () => fetchAttributeValues(attributeId!),
    enabled: attributeId !== undefined,
    placeholderData: (previous) => previous,
    staleTime: 15 * 60 * 1000,
    gcTime: 20 * 60 * 1000,
  });

  return {
    values: data?.data ?? [],
    meta: data?.meta,
    isLoading,
    isFetching,
    isError,
    error: error as Error | null,
  };
}
