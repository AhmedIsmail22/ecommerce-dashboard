import { z } from "zod";

const MAX_IMAGE_BYTES = 10 * 1024 * 1024; // 10MB, matches backend max:10240 (KB)
const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];

const imageFile = (required: boolean) => {
  const base = z
    .instanceof(File)
    .refine((f) => f.size <= MAX_IMAGE_BYTES, "Max size is 10MB")
    .refine((f) => ALLOWED_IMAGE_TYPES.includes(f.type), "Only jpg/jpeg/png/webp allowed");
  return required ? base : base.optional();
};

const bilingual = (required: boolean, max = 255) => {
  const str = required
    ? z.string().min(1, "Required").max(max)
    : z.string().max(max).optional().or(z.literal(""));
  return z.object({ ar: str, en: str });
};

const baseShape = {
  titles: bilingual(true, 255),
  subtitles: bilingual(false, 255).optional(),
  button_texts: bilingual(false, 255).optional(),
  button_url: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  sort_order: z.coerce.number().int().min(0).optional(),
  is_active: z.boolean().optional(),
  starts_at: z.string().optional().or(z.literal("")),
  ends_at: z.string().optional().or(z.literal("")),
  mobile_images: z
    .object({
      ar: imageFile(false),
      en: imageFile(false),
    })
    .optional(),
};

// Backend requires BOTH ar+en together if the parent key is sent at all
// (required_with on each sub-key). Mirror that here.
function refineBothOrNeither<T extends { ar?: string; en?: string } | undefined>(
  value: T,
  label: string
) {
  if (!value) return true;
  const arFilled = !!value.ar && value.ar.length > 0;
  const enFilled = !!value.en && value.en.length > 0;
  return arFilled === enFilled;
}

function refineDates(data: { starts_at?: string; ends_at?: string }) {
  if (data.starts_at && data.ends_at) {
    return new Date(data.ends_at) >= new Date(data.starts_at); // after_or_equal
  }
  return true;
}

function refineButtonUrl(data: {
  button_texts?: { ar?: string; en?: string };
  button_url?: string;
}) {
  const hasButtonText =
    (data.button_texts?.ar && data.button_texts.ar.length > 0) ||
    (data.button_texts?.en && data.button_texts.en.length > 0);
  if (hasButtonText) {
    return !!data.button_url && data.button_url.length > 0;
  }
  return true;
}

function refineMobileImages(data: {
  mobile_images?: { ar?: File; en?: File };
}) {
  if (!data.mobile_images) return true;
  const arFilled = data.mobile_images.ar instanceof File;
  const enFilled = data.mobile_images.en instanceof File;
  return arFilled === enFilled;
}

export const createBannerSchema = z
  .object({
    ...baseShape,
    images: z.object({
      ar: imageFile(true),
      en: imageFile(true),
    }),
  })
  .refine((d) => refineBothOrNeither(d.subtitles, "subtitles"), {
    message: "Both Arabic and English subtitle are required together",
    path: ["subtitles", "en"],
  })
  .refine((d) => refineBothOrNeither(d.button_texts, "button_texts"), {
    message: "Both Arabic and English button text are required together",
    path: ["button_texts", "en"],
  })
  .refine(refineDates, { message: "End date must be on/after start date", path: ["ends_at"] })
  .refine(refineButtonUrl, {
    message: "Button URL is required when button text is set",
    path: ["button_url"],
  })
  .refine(refineMobileImages, {
    message: "Both Arabic and English mobile image are required together",
    path: ["mobile_images", "en"],
  });

export const editBannerSchema = z
  .object({
    ...baseShape,
    // existing images stay if not replaced — never required again on edit
    images: z
      .object({
        ar: imageFile(false),
        en: imageFile(false),
      })
      .optional(),
  })
  .refine((d) => refineBothOrNeither(d.subtitles, "subtitles"), {
    message: "Both Arabic and English subtitle are required together",
    path: ["subtitles", "en"],
  })
  .refine((d) => refineBothOrNeither(d.button_texts, "button_texts"), {
    message: "Both Arabic and English button text are required together",
    path: ["button_texts", "en"],
  })
  .refine(refineDates, { message: "End date must be on/after start date", path: ["ends_at"] })
  .refine(refineButtonUrl, {
    message: "Button URL is required when button text is set",
    path: ["button_url"],
  })
  .refine(refineMobileImages, {
    message: "Both Arabic and English mobile image are required together",
    path: ["mobile_images", "en"],
  });

export type BannerFormValues = z.infer<typeof editBannerSchema>;