import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { HiX } from "react-icons/hi";
import { useTranslation } from "react-i18next";
import {
  useCreateAttribute,
  useUpdateAttribute,
} from "./useAttributeMutations";
import { useAttribute } from "./useAttribute";
import type { Attribute } from "./types";

const attributeSchema = z.object({
  name_en: z.string().min(2, "English name is required (min 2 chars)").max(100),
  name_ar: z.string().min(2, "Arabic name is required (min 2 chars)").max(100),
});

type AttributeFormValues = z.infer<typeof attributeSchema>;

type AttributeModalProps = {
  open: boolean;
  attribute: Attribute | null;
  onClose: () => void;
};

export function AttributeModal({ open, attribute, onClose }: AttributeModalProps) {
  const isEdit = Boolean(attribute);
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === "ar";

  const { attribute: fullAttribute } = useAttribute(isEdit ? attribute?.id : undefined);

  const createMutation = useCreateAttribute();
  const updateMutation = useUpdateAttribute(attribute?.id ?? 0);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AttributeFormValues>({
    resolver: zodResolver(attributeSchema),
  });

  useEffect(() => {
    if (open) {
      if (isEdit && fullAttribute) {
        reset({
          name_en: fullAttribute.translations?.find((tr) => tr.locale === "en")?.name ?? "",
          name_ar: fullAttribute.translations?.find((tr) => tr.locale === "ar")?.name ?? "",
        });
      } else {
        reset({ name_en: "", name_ar: "" });
      }
    }
  }, [open, isEdit, fullAttribute, reset]);

  if (!open) return null;

  const isSaving = createMutation.isPending || updateMutation.isPending;

  const onSubmit = (values: AttributeFormValues) => {
    if (isEdit) {
      updateMutation.mutate(values, { onSuccess: onClose });
    } else {
      createMutation.mutate(values, { onSuccess: onClose });
    }
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-brand-primary focus:ring-1 focus:ring-brand-primary";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-xl"
        dir={isRtl ? "rtl" : "ltr"}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-800">
            {isEdit ? t("editAttribute") : t("addNewAttribute")}
          </h2>
          <button
            onClick={onClose}
            className="rounded-full p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
            aria-label={t("close")}
          >
            <HiX size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-600">
              {t("nameEn")}
            </label>
            <input
              dir="ltr"
              placeholder={t("placeholderEn")}
              className={inputClass}
              {...register("name_en")}
            />
            {errors.name_en && (
              <p className="mt-1 text-xs text-red-500">{errors.name_en.message}</p>
            )}
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-600">
              {t("nameAr")}
            </label>
            <input
              dir="rtl"
              placeholder={t("placeholderAr")}
              className={inputClass}
              {...register("name_ar")}
            />
            {errors.name_ar && (
              <p className="mt-1 text-xs text-red-500">{errors.name_ar.message}</p>
            )}
          </div>

          <div className="mt-2 flex justify-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl px-6 py-2.5 text-sm font-medium text-slate-500 transition-colors hover:bg-slate-100"
            >
              {t("cancel")}
            </button>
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
