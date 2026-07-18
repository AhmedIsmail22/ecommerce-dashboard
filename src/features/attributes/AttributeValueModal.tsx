import { useEffect, useState } from "react";
import { HiX } from "react-icons/hi";
import { useTranslation } from "react-i18next";
import {
  useCreateAttributeValue,
  useUpdateAttributeValue,
} from "./useAttributeMutations";
import type { AttributeValue } from "./types";

type AttributeValueModalProps = {
  open: boolean;
  attributeId: number;
  value: AttributeValue | null;
  onClose: () => void;
};

export function AttributeValueModal({
  open,
  attributeId,
  value,
  onClose,
}: AttributeValueModalProps) {
  const isEdit = Boolean(value);
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === "ar";

  const [valueEn, setValueEn] = useState("");
  const [valueAr, setValueAr] = useState("");

  const createMutation = useCreateAttributeValue(attributeId);
  const updateMutation = useUpdateAttributeValue(attributeId, value?.id ?? 0);

  useEffect(() => {
    if (open) {
      if (isEdit && value) {
        setValueEn(value.translations?.find((tr) => tr.locale === "en")?.value ?? "");
        setValueAr(value.translations?.find((tr) => tr.locale === "ar")?.value ?? "");
      } else {
        setValueEn("");
        setValueAr("");
      }
    }
  }, [open, isEdit, value]);

  if (!open) return null;

  const isSaving = createMutation.isPending || updateMutation.isPending;

  function handleSave() {
    const payload = { value_en: valueEn, value_ar: valueAr };
    if (isEdit) {
      updateMutation.mutate(payload, { onSuccess: onClose });
    } else {
      createMutation.mutate(payload, { onSuccess: onClose });
    }
  }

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
            {isEdit ? t("editAttributeValue") : t("addNewAttributeValue")}
          </h2>
          <button
            onClick={onClose}
            className="rounded-full p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
            aria-label={t("close")}
          >
            <HiX size={18} />
          </button>
        </div>

        <div className="flex flex-col gap-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-600">
              {t("valueEn")}
            </label>
            <input
              dir="ltr"
              placeholder={t("placeholderEn")}
              className={inputClass}
              value={valueEn}
              onChange={(e) => setValueEn(e.target.value)}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-600">
              {t("valueAr")}
            </label>
            <input
              dir="rtl"
              placeholder={t("placeholderAr")}
              className={inputClass}
              value={valueAr}
              onChange={(e) => setValueAr(e.target.value)}
            />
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
              type="button"
              onClick={handleSave}
              disabled={isSaving}
              className="rounded-xl bg-brand-primary px-10 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-primary/90 disabled:opacity-60"
            >
              {isSaving ? t("saving") : t("save")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
