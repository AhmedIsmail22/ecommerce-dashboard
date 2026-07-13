import { z } from "zod";

const imageRules = (file: File) =>
  file.size <= 2 * 1024 * 1024 &&
  ["image/jpeg", "image/jpg", "image/png", "image/webp"].includes(file.type);

const imageErrorMessage =
  "الصورة مطلوبة، بصيغة jpg/jpeg/png/webp، وحجمها أقل من 2 ميجا";

const baseFields = {
  name_en: z.string().min(2, "الاسم بالإنجليزية مطلوب (حرفين على الأقل)").max(100),
  name_ar: z.string().min(2, "الاسم بالعربية مطلوب (حرفين على الأقل)").max(100),
};

/** Create: image is required. */
export const createCategorySchema = z.object({
  ...baseFields,
  image: z.instanceof(File, { message: "الصورة مطلوبة" }).refine(imageRules, imageErrorMessage),
});

/** Edit: image is optional (keep the existing one if not replaced). */
export const editCategorySchema = z.object({
  ...baseFields,
  image: z
    .instanceof(File)
    .refine(imageRules, imageErrorMessage)
    .optional(),
});

export type CategoryFormValues = z.infer<typeof editCategorySchema>;