import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { HiArrowRight } from "react-icons/hi";
import {
  createCategorySchema,
  editCategorySchema,
  type CategoryFormValues,
} from "@/features/categories/categoriesSchema";
import { useCategory } from "@/features/categories/useCategory";
import {
  useCreateCategory,
  useUpdateCategory,
} from "@/features/categories/useCategoryMutations";
import { FormRow } from "@/components/FormRow";
import { ImageUploader } from "@/components/ImageUploader";
import { Button } from "@/components/Button";
import { Spinner } from "@/components/Spinner";
import { useTranslation } from "react-i18next";

export function CategoryForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const [activeLocale, setActiveLocale] = useState<"en" | "ar">("en");
  const { t } = useTranslation();

  const { category, isLoading } = useCategory(isEdit ? Number(id) : undefined);
  const createMutation = useCreateCategory();
  const updateMutation = useUpdateCategory(Number(id));
  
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
    if (category) {
      reset({
        name_en:
          category.translations?.find((tr) => tr.locale === "en")?.name ??
          category.name,
        name_ar:
          category.translations?.find((tr) => tr.locale === "ar")?.name ?? "",
      });
    }
  }, [category, reset]);

  const onSubmit = (values: CategoryFormValues) => {
    if (isEdit) {
      updateMutation.mutate(values);
    } else {
      createMutation.mutate(values);
    }
  };

  const isSaving = createMutation.isPending || updateMutation.isPending;

  if (isEdit && isLoading) return <Spinner />;

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6">
      <button
        onClick={() => navigate("/categories")}
        className="flex w-fit items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
      >
        <HiArrowRight size={16} />
        {t("backToCategories")}
      </button>

      <h1 className="text-2xl font-semibold">
        {isEdit ? t("editCategory") : t("newCategory")}
      </h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="mb-4 inline-flex rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
          {(["en", "ar"] as const).map((locale) => (
            <button
              key={locale}
              type="button"
              onClick={() => setActiveLocale(locale)}
              className={`rounded-md px-4 py-1.5 text-sm font-medium transition-colors ${
                activeLocale === locale
                  ? "bg-white text-brand-700 shadow-sm dark:bg-slate-900 dark:text-brand-400"
                  : "text-slate-500 dark:text-slate-400"
              }`}
            >
              {locale === "en" ? "English" : "العربية"}
            </button>
          ))}
        </div>

        <div className={activeLocale === "en" ? "block" : "hidden"}>
          <FormRow label={t("categoryNameEn")} htmlFor="name_en" error={errors.name_en?.message}>
            <input
              id="name_en"
              dir="ltr"
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
              {...register("name_en")}
            />
          </FormRow>
        </div>

        <div className={activeLocale === "ar" ? "block" : "hidden"}>
          <FormRow label={t("categoryNameAr")} htmlFor="name_ar" error={errors.name_ar?.message}>
            <input
              id="name_ar"
              dir="rtl"
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
              {...register("name_ar")}
            />
          </FormRow>
        </div>

        <div className="mb-6 mt-2">
          <label className="mb-1.5 block text-sm font-medium">{t("categoryImage")}</label>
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

        <div className="flex justify-end gap-3">
          <Button
            type="button"
            variant="secondary"
            onClick={() => navigate("/categories")}
          >
            {t("cancel")}
          </Button>
          <Button type="submit" disabled={isSaving}>
            {isSaving ? t("saving") : t("save")}
          </Button>
        </div>
      </form>
    </div>
  );
}
