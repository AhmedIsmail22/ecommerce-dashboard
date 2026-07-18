import { useQuery } from "@tanstack/react-query";
import { fetchAttributes } from "./attributesService";
import type { AttributeListParams } from "./types";

export function useAttributes(params: AttributeListParams) {
  const { data, isLoading, isFetching, isError, error } = useQuery({
    queryKey: ["attributes", params],
    queryFn: () => fetchAttributes(params),
    placeholderData: (previous) => previous,
    staleTime: 15 * 60 * 1000,
    gcTime: 20 * 60 * 1000,
  });

  return {
    attributes: data?.data ?? [],
    meta: data?.meta,
    isLoading,
    isFetching,
    isError,
    error: error as Error | null,
  };
}
