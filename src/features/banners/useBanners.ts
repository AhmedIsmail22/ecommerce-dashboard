import { useQuery } from "@tanstack/react-query";
import { fetchBanners } from "./bannersService";
import type { BannerListParams } from "./types";

export function useBanners(params: BannerListParams) {
  const { data, isLoading, isFetching, isError, error } = useQuery({
    queryKey: ["banners", params],
    queryFn: () => fetchBanners(params),
    placeholderData: (previous) => previous,
    staleTime: 15 * 60 * 1000,
    gcTime: 20 * 60 * 1000,
  });

  return {
    banners: data?.data ?? [],
    meta: data?.meta,
    isLoading,
    isFetching,
    isError,
    error: error as Error | null,
  };
}
