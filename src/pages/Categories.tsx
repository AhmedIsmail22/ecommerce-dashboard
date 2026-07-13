import { useState } from "react";
import { HiOutlinePlus, HiOutlinePencil, HiOutlineTrash, HiOutlineSearch } from "react-icons/hi";
import { useCategories } from "@/features/categories/useCategories";
import { useDeleteCategory } from "@/features/categories/useCategoryMutations";
import { Spinner } from "@/components/Spinner";
import { Pagination } from "@/components/Pagination";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { CategoryModal } from "@/features/categories/CategoryModal";
import type { Category } from "@/features/categories/types";
import { useTranslation } from "react-i18next";

export function Categories() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pendingDelete, setPendingDelete] = useState<Category | null>(null);
  const [modalCategory, setModalCategory] = useState<Category | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const { t, i18n } = useTranslation(); 
  const isRtl = i18n.language === "ar"; 
  document.title = t("appName") + " | " + t("categories"); // 👈 تم إضافة هذا السطر لتغيير عنوان الصفحة عند الدخول إلى صفحة الفئات

  const { categories, meta, isLoading, isError, error, isFetching } =
    useCategories({ search: search || undefined, page, per_page: 15 });

  const { mutate: remove, isPending: isDeleting } = useDeleteCategory();

  const getCategoryName = (category: Category | null) => {
    if (!category) return "";
    return category.translations?.find(t => t.locale === (isRtl ? "ar" : "en"))?.name || category.name;
  };

  function confirmDelete() {
    if (!pendingDelete) return;
    remove(pendingDelete.id, { onSuccess: () => setPendingDelete(null) });
  }

  function openCreateModal() {
    setModalCategory(null);
    setIsModalOpen(true);
  }

  function openEditModal(category: Category) {
    setModalCategory(category);
    setIsModalOpen(true);
  }

  return (
    <div className="flex flex-col gap-6" dir={isRtl ? "rtl" : "ltr"}>
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl bg-white px-6 py-5 shadow-sm">
        <h1 className="text-base font-semibold text-slate-700 flex items-center gap-2">
          <span className="text-slate-400">|</span> {t('categories')}
        </h1>

        <div className="flex items-center gap-3">
          <button
            onClick={openCreateModal}
            className="flex items-center gap-2 rounded-lg bg-brand-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-primary/90"
          >
            <HiOutlinePlus size={18} />
            {t("addNewCategory")}
          </button>

          <div className="relative flex items-center w-full sm:w-auto">
            <input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder={t("search")}
              className="w-full sm:w-56 rounded-lg border border-slate-200 bg-white py-2.5 ps-10 pe-4 text-sm outline-none transition-colors focus:border-brand-primary focus:ring-1 focus:ring-brand-primary"
            />
            
            <HiOutlineSearch size={18} className="absolute start-3 text-slate-400 pointer-events-none" />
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
            {t("errorLoadingCategories")}: {error?.message}
          </p>
        ) : categories.length === 0 ? (
          <div className="p-12 text-center text-slate-500">
            <p className="font-medium">{t("noData")}</p>
            <p className="mt-1 text-sm">{t("noDataMessage")}</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[600px]">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/50">
                  <th className="px-6 py-4 text-start font-medium text-slate-400">
                    {t("image")}
                  </th>
                  <th className="px-6 py-4 text-start font-medium text-slate-400">
                    {t("name")}
                  </th>
                  <th className="px-6 py-4 text-start font-medium text-slate-400">
                    {t("actions")}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {categories.map((category) => (
                  <tr
                    key={category.id}
                    className="transition-opacity hover:bg-slate-50/40"
                    style={{ opacity: isFetching ? 0.6 : 1 }}
                  >
                    <td className="px-6 py-4">
                      <img
                        src={category.image_url}
                        alt={getCategoryName(category)} // 👈 تم الإصلاح هنا ليعمل مع الـ Array الجديد
                        className="h-10 w-10 rounded-full object-cover border border-slate-100"
                      />
                    </td>
                    <td className="px-6 py-4 text-start font-medium text-slate-700">
                      {getCategoryName(category)} {/* 👈 يعرض الاسم فوراً بدون طلب شبكة جديد */}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => openEditModal(category)}
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-brand-primary/40 text-brand-primary transition-colors hover:bg-brand-light"
                          aria-label={t("edit")}
                        >
                          <HiOutlinePencil size={16} />
                        </button>

                        <button
                          onClick={() => setPendingDelete(category)}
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

      <CategoryModal
        open={isModalOpen}
        category={modalCategory}
        onClose={() => setIsModalOpen(false)}
      />

      <ConfirmDialog
        open={!!pendingDelete}
        title={`${t("delete")} "${getCategoryName(pendingDelete)}"${isRtl ? "؟" : "?"}`} // 👈 تم الإصلاح هنا حتى لا يظهر كـ undefined
        description={t("deleteConfirmationMessage")}
        confirmLabel={t("confirm")}
        isConfirming={isDeleting}
        onConfirm={confirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  );
}

