import { useEffect, useState, useMemo } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { HiX } from "react-icons/hi";
import { useTranslation } from "react-i18next";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import {
  createBannerSchema,
  editBannerSchema,
  type BannerFormValues,
} from "./bannersSchema";
import {
  useCreateBanner,
  useUpdateBanner,
} from "./useBannerMutations";
import { ImageUploader } from "@/components/ImageUploader";
import type { Banner } from "./types";

interface BannerModalProps {
  open: boolean;
  banner: Banner | null;
  onClose: () => void;
}

export function BannerModal({ open, banner, onClose }: BannerModalProps) {
  const isEdit = Boolean(banner);
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === "ar";

  const createMutation = useCreateBanner();
  const updateMutation = useUpdateBanner(banner?.id ?? 0);

  const [backendErrors, setBackendErrors] = useState<Record<string, string>>({});

  const {
    control,
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<BannerFormValues>({
    resolver: zodResolver(isEdit ? editBannerSchema : createBannerSchema),
    defaultValues: {
      title: "",
      subtitle: "",
      button_text: "",
      button_url: "",
      order: 0,
      is_active: true,
      starts_at: "",
      ends_at: "",
    },
  });

  const watchedTitle = watch("title");
  const watchedSubtitle = watch("subtitle");
  const watchedButtonText = watch("button_text");
  const watchedImage = watch("image");
  const watchedIsActive = watch("is_active");

  useEffect(() => {
    if (open) {
      setBackendErrors({});
      reset({
        title: banner?.title ?? "",
        subtitle: banner?.subtitle ?? "",
        button_text: banner?.button_text ?? "",
        button_url: banner?.button_url ?? "",
        order: banner?.order ?? 0,
        is_active: banner?.is_active ?? true,
        starts_at: banner?.starts_at
          ? banner.starts_at.replace(" ", "T").slice(0, 16)
          : "",
        ends_at: banner?.ends_at
          ? banner.ends_at.replace(" ", "T").slice(0, 16)
          : "",
      });
    }
  }, [open, banner, reset]);


  const previewImageUrl = useMemo(() => {
      if (watchedImage) return URL.createObjectURL(watchedImage);
      return banner?.image_url ?? "";
    }, [watchedImage, banner?.image_url]);

  if (!open) return null;  

  const isSaving = createMutation.isPending || updateMutation.isPending;

  const onSubmit = (values: BannerFormValues) => {
    setBackendErrors({});
    const mutation = isEdit ? updateMutation : createMutation;
    mutation.mutate(values, {
      onSuccess: onClose,
      onError: (error: Error) => {
        const match = error.message.match(/"errors":\s*(\{[^}]+\})/);
        if (match) {
          try {
            const parsed = JSON.parse(match[1]);
            setBackendErrors(parsed);
          } catch {
            // not JSON, ignore
          }
        }
      },
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white p-6 shadow-xl"
        dir={isRtl ? "rtl" : "ltr"}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-800">
            {isEdit ? t("editBanner") : t("addNewBanner")}
          </h2>
          <button
            onClick={onClose}
            className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
            aria-label={t("close")}
          >
            <HiX size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
          {Object.keys(backendErrors).length > 0 && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-3">
              {Object.entries(backendErrors).map(([field, message]) => (
                <p key={field} className="text-sm text-red-600">
                  {message}
                </p>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-600">
                {t("bannerTitle")} *
              </label>
              <input
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-brand-primary focus:ring-1 focus:ring-brand-primary"
                {...register("title")}
              />
              {errors.title && (
                <p className="mt-1 text-xs text-red-500">{errors.title.message}</p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-600">
                {t("bannerSubtitle")}
              </label>
              <input
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-brand-primary focus:ring-1 focus:ring-brand-primary"
                {...register("subtitle")}
              />
              {errors.subtitle && (
                <p className="mt-1 text-xs text-red-500">{errors.subtitle.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-600">
                {t("bannerImage")} *
              </label>
              <Controller
                control={control}
                name="image"
                render={({ field }) => (
                  <ImageUploader
                    value={field.value}
                    existingImageUrl={banner?.image_url}
                    onChange={field.onChange}
                    error={errors.image?.message as string | undefined}
                  />
                )}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-600">
                {t("bannerMobileImage")}
              </label>
              <Controller
                control={control}
                name="mobile_image"
                render={({ field }) => (
                  <ImageUploader
                    value={field.value}
                    existingImageUrl={banner?.mobile_image_url ?? undefined}
                    onChange={field.onChange}
                    error={errors.mobile_image?.message as string | undefined}
                  />
                )}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-600">
                {t("bannerButtonText")}
              </label>
              <input
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-brand-primary focus:ring-1 focus:ring-brand-primary"
                {...register("button_text")}
              />
              {errors.button_text && (
                <p className="mt-1 text-xs text-red-500">{errors.button_text.message}</p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-600">
                {t("bannerButtonUrl")}
              </label>
              <input
                dir="ltr"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-brand-primary focus:ring-1 focus:ring-brand-primary"
                {...register("button_url")}
              />
              {errors.button_url && (
                <p className="mt-1 text-xs text-red-500">{errors.button_url.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-600">
                {t("bannerOrder")}
              </label>
              <input
                type="number"
                min={0}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-brand-primary focus:ring-1 focus:ring-brand-primary"
                {...register("order")}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-600">
                {t("bannerStartsAt")}
              </label>
              <Controller
                control={control}
                name="starts_at"
                render={({ field }) => (
                  <DatePicker
                    selected={field.value ? new Date(field.value) : null}
                    onChange={(date: Date | null) =>
                      field.onChange(date ? date.toISOString().slice(0, 16) : "")
                    }
                    showTimeSelect
                    dateFormat="yyyy-MM-dd HH:mm"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-brand-primary focus:ring-1 focus:ring-brand-primary"
                    placeholderText={t("bannerStartsAt")}
                  />
                )}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-600">
                {t("bannerEndsAt")}
              </label>
              <Controller
                control={control}
                name="ends_at"
                render={({ field }) => (
                  <DatePicker
                    selected={field.value ? new Date(field.value) : null}
                    onChange={(date: Date | null) =>
                      field.onChange(date ? date.toISOString().slice(0, 16) : "")
                    }
                    showTimeSelect
                    dateFormat="yyyy-MM-dd HH:mm"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-brand-primary focus:ring-1 focus:ring-brand-primary"
                    placeholderText={t("bannerEndsAt")}
                  />
                )}
              />
              {errors.ends_at && (
                <p className="mt-1 text-xs text-red-500">{errors.ends_at.message}</p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <label className="text-sm font-medium text-slate-600">
              {t("bannerIsActive")}
            </label>
            <Controller
              control={control}
              name="is_active"
              render={({ field }) => (
                <button
                  dir="ltr"
                  type="button"
                  onClick={() => field.onChange(!field.value)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                    field.value ? "bg-brand-primary" : "bg-slate-300"
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow ring-0 transition-transform ${
                      field.value ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              )}
            />
            <span className="text-sm text-slate-500">
              {watchedIsActive ? t("active") : t("inactive")}
            </span>
          </div>

          <div className="mt-2 border-t border-slate-100 pt-4">
            <p className="mb-3 text-sm font-medium text-slate-600">{t("bannerPreview")}</p>
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
              {previewImageUrl ? (
                <div className="relative">
                  <img
                    src={previewImageUrl}
                    alt={watchedTitle || "Banner preview"}
                    className="h-48 w-full object-cover"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/30 p-4 text-center">
                    {watchedSubtitle && (
                      <p className="mb-1 text-sm text-white/80">{watchedSubtitle}</p>
                    )}
                    {watchedTitle && (
                      <h3 className="text-xl font-bold text-white">{watchedTitle}</h3>
                    )}
                    {watchedButtonText && (
                      <span className="mt-2 rounded-lg bg-brand-primary px-4 py-1.5 text-sm font-medium text-white">
                        {watchedButtonText}
                      </span>
                    )}
                  </div>
                </div>
              ) : (
                <div className="flex h-48 items-center justify-center text-sm text-slate-400">
                  {t("bannerNoImage")}
                </div>
              )}
            </div>
          </div>

          <div className="mt-2 flex justify-center">
            <button
              type="submit"
              disabled={isSaving}
              className="rounded-xl bg-brand-primary px-10 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-primary/90 disabled:opacity-60"
            >
              {isSaving ? t("saving") : t("save")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
