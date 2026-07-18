import { useQuery } from "@tanstack/react-query";
import { fetchAttribute } from "./attributesService";

export function useAttribute(id?: number) {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["attributes", id],
    queryFn: () => fetchAttribute(id!),
    enabled: id !== undefined,
  });

  return { attribute: data, isLoading, isError };
}
