import { useState } from "react";
import {
  HiOutlinePlus,
  HiOutlinePencil,
  HiOutlineTrash,
  HiOutlineSearch,
  HiOutlineViewList,
} from "react-icons/hi";
import { useTranslation } from "react-i18next";
import { useAttributes } from "@/features/attributes/useAttributes";
import { useDeleteAttribute } from "@/features/attributes/useAttributeMutations";
import { AttributeModal } from "@/features/attributes/AttributeModal";
import { AttributeValuesPanel } from "@/features/attributes/AttributeValuesPanel";
import { Spinner } from "@/components/Spinner";
import { Pagination } from "@/components/Pagination";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import type { Attribute } from "@/features/attributes/types";

export function Attributes() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pendingDelete, setPendingDelete] = useState<Attribute | null>(null);
  const [modalAttribute, setModalAttribute] = useState<Attribute | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewingValues, setViewingValues] = useState<Attribute | null>(null);

  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === "ar";
  document.title = t("appName") + " | " + t("attributes");

  const { attributes, meta, isLoading, isError, error, isFetching } = useAttributes({
    search: search || undefined,
    page,
    per_page: 15,
  });

  const { mutate: remove, isPending: isDeleting } = useDeleteAttribute();

  const getAttributeName = (item: Attribute | null) => {
    if (!item) return "";
    return (
      item.translations?.find((tr) => tr.locale === (isRtl ? "ar" : "en"))
        ?.name || item.name
    );
  };

  function confirmDelete() {
    if (!pendingDelete) return;
    remove(pendingDelete.id, { onSuccess: () => setPendingDelete(null) });
  }

  function openCreateModal() {
    setModalAttribute(null);
    setIsModalOpen(true);
  }

  function openEditModal(attr: Attribute) {
    setModalAttribute(attr);
    setIsModalOpen(true);
  }

  function openValuesPanel(attr: Attribute) {
    setViewingValues(attr);
  }

  return (
    <div className="flex flex-col gap-6" dir={isRtl ? "rtl" : "ltr"}>
      <div className="flex flex-col gap-4 rounded-3xl bg-white px-6 py-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <h1 className="flex items-center gap-2 text-base font-semibold text-slate-700">
          <span className="text-slate-400">|</span> {t("attributes")}
        </h1>

        <div className="flex items-center gap-3">
          <button
            onClick={openCreateModal}
            className="flex items-center gap-2 rounded-lg bg-brand-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-primary/90"
          >
            <HiOutlinePlus size={18} />
            {t("addNewAttribute")}
          </button>

          <div className="relative flex w-full items-center sm:w-auto">
            <input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder={t("search")}
              className="w-full rounded-lg border border-slate-200 bg-white py-2.5 ps-10 pe-4 text-sm outline-none transition-colors focus:border-brand-primary focus:ring-1 focus:ring-brand-primary sm:w-56"
            />
            <HiOutlineSearch
              size={18}
              className="pointer-events-none absolute start-3 text-slate-400"
            />
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-3xl bg-white shadow-sm">
        {isLoading ? (
          <div className="p-10">
            <Spinner />
          </div>
        ) : isError ? (
          <p className="p-6 text-center text-red-600">
            {t("errorLoadingAttributes")}: {error?.message}
          </p>
        ) : attributes.length === 0 ? (
          <div className="p-12 text-center text-slate-500">
            <p className="font-medium">{t("noData")}</p>
            <p className="mt-1 text-sm">{t("noAttributesMessage")}</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-sm">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/50">
                  <th className="px-6 py-4 text-start font-medium text-slate-400">
                    {t("name")}
                  </th>
                  <th className="px-6 py-4 text-start font-medium text-slate-400">
                    {t("valuesCount")}
                  </th>
                  <th className="px-6 py-4 text-start font-medium text-slate-400">
                    {t("actions")}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {attributes.map((attr) => (
                  <tr
                    key={attr.id}
                    className="transition-opacity hover:bg-slate-50/40"
                    style={{ opacity: isFetching ? 0.6 : 1 }}
                  >
                    <td className="px-6 py-4 text-start font-medium text-slate-700">
                      {getAttributeName(attr)}
                    </td>
                    <td className="px-6 py-4 text-start text-slate-600">
                      {attr.values && attr.values.length > 0 ? (
                        <span className="inline-flex items-center rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700">
                          {attr.values.length}
                        </span>
                      ) : (
                        <span className="text-slate-400">-</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => openValuesPanel(attr)}
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 text-slate-500 transition-colors hover:border-brand-primary hover:bg-brand-light hover:text-brand-primary"
                          aria-label={t("viewValues")}
                          title={t("viewValues")}
                        >
                          <HiOutlineViewList size={16} />
                        </button>
                        <button
                          onClick={() => openEditModal(attr)}
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-brand-primary/40 text-brand-primary transition-colors hover:bg-brand-light"
                          aria-label={t("edit")}
                        >
                          <HiOutlinePencil size={16} />
                        </button>
                        <button
                          onClick={() => setPendingDelete(attr)}
                          className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-500 text-white transition-colors hover:bg-red-600"
                          aria-label={t("delete")}
                        >
                          <HiOutlineTrash size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {meta && (
        <Pagination
          currentPage={meta.current_page}
          lastPage={meta.last_page}
          total={meta.total}
          onPageChange={setPage}
        />
      )}

      <AttributeModal
        open={isModalOpen}
        attribute={modalAttribute}
        onClose={() => setIsModalOpen(false)}
      />

      <AttributeValuesPanel
        open={!!viewingValues}
        attribute={viewingValues}
        onClose={() => setViewingValues(null)}
      />

      <ConfirmDialog
        open={!!pendingDelete}
        title={`${t("delete")} "${getAttributeName(pendingDelete)}"${isRtl ? "؟" : "?"}`}
        description={t("deleteAttributeConfirmationMessage")}
        confirmLabel={t("confirm")}
        isConfirming={isDeleting}
        onConfirm={confirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  );
}
