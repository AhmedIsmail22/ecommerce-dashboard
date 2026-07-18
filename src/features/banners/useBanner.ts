import { useQuery } from "@tanstack/react-query";
import { fetchBanner } from "./bannersService";

export function useBanner(id?: number) {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["banners", id],
    queryFn: () => fetchBanner(id!),
    enabled: id !== undefined,
  });

  return { banner: data, isLoading, isError };
}
