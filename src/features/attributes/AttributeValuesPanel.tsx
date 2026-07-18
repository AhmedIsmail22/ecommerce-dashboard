import { useState } from "react";
import {
  HiOutlinePlus,
  HiOutlinePencil,
  HiOutlineTrash,
  HiX,
} from "react-icons/hi";
import { useTranslation } from "react-i18next";
import { useAttributeValues } from "./useAttributeValues";
import { useDeleteAttributeValue } from "./useAttributeMutations";
import { AttributeValueModal } from "./AttributeValueModal";
import { Spinner } from "@/components/Spinner";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import type { Attribute, AttributeValue } from "./types";

type AttributeValuesPanelProps = {
  open: boolean;
  attribute: Attribute | null;
  onClose: () => void;
};

export function AttributeValuesPanel({
  open,
  attribute,
  onClose,
}: AttributeValuesPanelProps) {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === "ar";

  const [isValueModalOpen, setIsValueModalOpen] = useState(false);
  const [editingValue, setEditingValue] = useState<AttributeValue | null>(null);
  const [pendingDelete, setPendingDelete] = useState<AttributeValue | null>(null);

  const { values, isLoading, isError, error, isFetching } = useAttributeValues(
    attribute?.id
  );

  const deleteValueMutation = useDeleteAttributeValue(attribute?.id ?? 0);

  function getAttributeValueName(val: AttributeValue | null) {
    if (!val) return "";
    return (
      val.translations?.find((tr) => tr.locale === (isRtl ? "ar" : "en"))
        ?.value || val.value
    );
  }

  function openCreateValueModal() {
    setEditingValue(null);
    setIsValueModalOpen(true);
  }

  function openEditValueModal(val: AttributeValue) {
    setEditingValue(val);
    setIsValueModalOpen(true);
  }

  function confirmDeleteValue() {
    if (!pendingDelete) return;
    deleteValueMutation.mutate(pendingDelete.id, {
      onSuccess: () => setPendingDelete(null),
    });
  }

  if (!open || !attribute) return null;

  const attributeName =
    attribute.translations?.find((tr) => tr.locale === (isRtl ? "ar" : "en"))
      ?.name || attribute.name;

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm"
        onClick={onClose}
      />

      <div
        className="fixed inset-y-0 end-0 z-50 flex w-full max-w-lg flex-col bg-white shadow-2xl"
        dir={isRtl ? "rtl" : "ltr"}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <div>
            <h2 className="text-lg font-bold text-slate-800">{t("attributeValues")}</h2>
            <p className="mt-0.5 text-sm text-slate-400">{attributeName}</p>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
            aria-label={t("close")}
          >
            <HiX size={18} />
          </button>
        </div>

        {/* Add button */}
        <div className="border-b border-slate-100 px-6 py-3">
          <button
            onClick={openCreateValueModal}
            className="flex items-center gap-2 rounded-lg bg-brand-primary px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-primary/90"
          >
            <HiOutlinePlus size={16} />
            {t("addNewAttributeValue")}
          </button>
        </div>

        {/* Values list */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {isLoading ? (
            <Spinner />
          ) : isError ? (
            <p className="text-center text-red-600">{error?.message}</p>
          ) : values.length === 0 ? (
            <div className="py-12 text-center text-slate-500">
              <p className="font-medium">{t("noData")}</p>
              <p className="mt-1 text-sm">{t("noAttributeValuesMessage")}</p>
            </div>
          ) : (
            <div className="flex flex-col gap-2" style={{ opacity: isFetching ? 0.6 : 1 }}>
              {values.map((val) => (
                <div
                  key={val.id}
                  className="flex items-center justify-between rounded-xl border border-slate-100 px-4 py-3 transition-colors hover:bg-slate-50/50"
                >
                  <span className="text-sm font-medium text-slate-700">
                    {getAttributeValueName(val)}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => openEditValueModal(val)}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-brand-primary/40 text-brand-primary transition-colors hover:bg-brand-light"
                      aria-label={t("edit")}
                    >
                      <HiOutlinePencil size={14} />
                    </button>
                    <button
                      onClick={() => setPendingDelete(val)}
                      className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-500 text-white transition-colors hover:bg-red-600"
                      aria-label={t("delete")}
                    >
                      <HiOutlineTrash size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Value modal */}
        <AttributeValueModal
          open={isValueModalOpen}
          attributeId={attribute.id}
          value={editingValue}
          onClose={() => setIsValueModalOpen(false)}
        />

        {/* Delete confirmation */}
        <ConfirmDialog
          open={!!pendingDelete}
          title={`${t("delete")} "${getAttributeValueName(pendingDelete)}"${isRtl ? "؟" : "?"}`}
          description={t("deleteConfirmationMessage")}
          confirmLabel={t("confirm")}
          isConfirming={deleteValueMutation.isPending}
          onConfirm={confirmDeleteValue}
          onCancel={() => setPendingDelete(null)}
        />
      </div>
    </>
  );
}
