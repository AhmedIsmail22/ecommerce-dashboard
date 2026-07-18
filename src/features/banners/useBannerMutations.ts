import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import {
  createBanner,
  updateBanner,
  deleteBanner,
  toggleBannerStatus,
  reorderBanners,
} from "./bannersService";
import type { BannerFormValues } from "./bannersSchema";
import type { ReorderPayload } from "./types";

export function useCreateBanner() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (values: BannerFormValues) => createBanner(values),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ["banners"] });
      toast.success(response.message);
    },
    onError: (error: Error) => toast.error(error.message),
  });
}

export function useUpdateBanner(id: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (values: BannerFormValues) => updateBanner(id, values),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ["banners"] });
      toast.success(response.message);
    },
    onError: (error: Error) => toast.error(error.message),
  });
}

export function useDeleteBanner() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => deleteBanner(id),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ["banners"] });
      toast.success(response.message);
    },
    onError: (error: Error) => toast.error(error.message),
  });
}

export function useToggleBannerStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => toggleBannerStatus(id),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ["banners"] });
      toast.success(response.message);
    },
    onError: (error: Error) => toast.error(error.message),
  });
}

export function useReorderBanners() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: ReorderPayload) => reorderBanners(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["banners"] });
    },
    onError: (error: Error) => toast.error(error.message),
  });
}
