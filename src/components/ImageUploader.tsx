import { useRef, useState, type DragEvent } from "react";
import { HiOutlinePhotograph, HiX } from "react-icons/hi";
import { useTranslation } from "react-i18next";

type ImageUploaderProps = {
  value?: File | null;
  existingImageUrl?: string;
  onChange: (file: File | undefined) => void;
  error?: string;
};

export function ImageUploader({
  value,
  existingImageUrl,
  onChange,
  error,
}: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const { t, i18n } = useTranslation();

  const isRtl = i18n.language === "ar"; 

  const previewUrl = value ? URL.createObjectURL(value) : existingImageUrl;

  function handleDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) onChange(file);
  }

  return (
    <div>
      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        dir={isRtl ? "rtl" : "ltr"}
        className={`relative flex h-40 cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed transition-colors ${
          isDragging
            ? "border-brand-500 bg-brand-50 dark:bg-brand-500/10"
            : "border-slate-300 hover:border-brand-400 dark:border-slate-700"
        }`
        }
      >
        {previewUrl ? (
          <>
            <img
              src={previewUrl}
              alt={t("imagePreview")}
              className="h-full w-full rounded-xl object-cover"
            />
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onChange(undefined);
              }}
              className="absolute end-2 top-2 rounded-full bg-slate-900/70 p-1 text-white hover:bg-slate-900"
              aria-label={t("removeImage")}
            >
              <HiX size={16} />
            </button>
          </>
        ) : (
          <>
            <HiOutlinePhotograph size={32} className="text-slate-400" />
            <p className="text-sm text-slate-500 dark:text-slate-400">
             {t("drag_the_image_here_or_tap_to_select")}
            </p>
            <p className="text-xs text-slate-400">jpg, png, webp — {t("below")} 2MB</p>
          </>
        )}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/jpg,image/png,image/webp"
        className="hidden"
        onChange={(e) => onChange(e.target.files?.[0])}
      />
      {error && <p className="mt-1.5 text-sm text-red-600">{error}</p>}
    </div>
  );
}