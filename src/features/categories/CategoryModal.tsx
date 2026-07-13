import { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { HiX } from "react-icons/hi";
import { useTranslation } from "react-i18next"; // استيراد هوك الترجمة
import {
  createCategorySchema,
  editCategorySchema,
  type CategoryFormValues,
} from "@/features/categories/categoriesSchema";
import {
  useCreateCategory,
  useUpdateCategory,
} from "@/features/categories/useCategoryMutations";
import { ImageUploader } from "@/components/ImageUploader";
import type { Category } from "@/features/categories/types";

interface CategoryModalProps {
  open: boolean;
  category: Category | null;
  onClose: () => void;
}

export function CategoryModal({ open, category, onClose }: CategoryModalProps) {
  const isEdit = Boolean(category);
  const { t, i18n } = useTranslation(); // تفعيل التابع t ومعرفة اللغة الحالية

  // تحديد اتجاه النصوص بناءً على لغة النظام الحالية
  const isRtl = i18n.language === "ar"; 

  const createMutation = useCreateCategory();
  const updateMutation = useUpdateCategory(category?.id ?? 0);

  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CategoryFormValues>({
    resolver: zodResolver(isEdit ? editCategorySchema : createCategorySchema),
  });

  useEffect(() => {
    if (open) {
      reset({
        name_en:
          category?.translations?.find((t) => t.locale === "en")?.name ??
          category?.name ??
          "",
        name_ar: category?.translations?.find((t) => t.locale === "ar")?.name ?? "",
      });
    }
  }, [open, category, reset]);

  if (!open) return null;

  const isSaving = createMutation.isPending || updateMutation.isPending;

  const onSubmit = (values: CategoryFormValues) => {
    if (isEdit) {
      updateMutation.mutate(values, { onSuccess: onClose });
    } else {
      createMutation.mutate(values, { onSuccess: onClose });
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-3xl bg-white p-6 shadow-xl"
        dir={isRtl ? "rtl" : "ltr"} // جعل اتجاه الكارت مرن ديناميكياً مع اللغة
        onClick={(e) => e.stopPropagation()}
      >
        {/* الهيدر الخاص بالمنبثقة */}
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-800">
            {isEdit ? t("editCategory") : t("addNewCategory")}
          </h2>
          <button
            onClick={onClose}
            className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
            aria-label={t("close")}
          >
            <HiX size={18} />
          </button>
        </div>

        {/* الفورم */}
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-4">
            {/* الحقل العربي */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-600">
                {t("nameAr")}
              </label>
              <input
                dir="rtl"
                placeholder={t("placeholderAr")}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-brand-primary focus:ring-1 focus:ring-brand-primary"
                {...register("name_ar")}
              />
              {errors.name_ar && (
                <p className="mt-1 text-xs text-red-500">{errors.name_ar.message}</p>
              )}
            </div>

            {/* الحقل الإنجليزي */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-600">
                {t("nameEn")}
              </label>
              <input
                dir="ltr"
                placeholder={t("placeholderEn")}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-brand-primary focus:ring-1 focus:ring-brand-primary"
                {...register("name_en")}
              />
              {errors.name_en && (
                <p className="mt-1 text-xs text-red-500">{errors.name_en.message}</p>
              )}
            </div>
          </div>

          {/* حقل رفع الصورة */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-600">
              {t("categoryImage")}
            </label>
            <Controller
              control={control}
              name="image"
              render={({ field }) => (
                <ImageUploader
                  value={field.value}
                  existingImageUrl={category?.image_url}
                  onChange={field.onChange}
                  error={errors.image?.message as string | undefined}
                />
              )}
            />
          </div>

          {/* زر الحفظ الإجراء المحاذى بالمنتصف */}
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