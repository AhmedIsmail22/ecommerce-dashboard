import { useState } from "react";
import { Link } from "react-router-dom";
import { HiOutlinePlus, HiOutlinePencil, HiOutlineTrash, HiOutlineSearch } from "react-icons/hi";
import { useCategories } from "@/features/categories/useCategories";
import { useDeleteCategory } from "@/features/categories/useCategoryMutations";
import { Button } from "@/components/Button";
import { Spinner } from "@/components/Spinner";
import { StatusBadge } from "@/components/StatusBadge";
import { Pagination } from "@/components/Pagination";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import type { Category } from "@/features/categories/types";

export function Categories() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<"" | "active" | "inactive">("");
  const [page, setPage] = useState(1);
  const [pendingDelete, setPendingDelete] = useState<Category | null>(null);

  const { categories, meta, isLoading, isError, error, isFetching } =
    useCategories({ search: search || undefined, status: status || undefined, page, per_page: 15 });

  const { mutate: remove, isPending: isDeleting } = useDeleteCategory();

  function confirmDelete() {
    if (!pendingDelete) return;
    remove(pendingDelete.id, { onSuccess: () => setPendingDelete(null) });
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">الفئات</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            إدارة فئات المنتجات وترجماتها.
          </p>
        </div>
        <Link to="/categories/new">
          <Button className="flex items-center gap-2">
            <HiOutlinePlus size={18} />
            فئة جديدة
          </Button>
        </Link>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <HiOutlineSearch
            size={18}
            className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="ابحث بالاسم..."
            className="w-full rounded-lg border border-slate-300 py-2 ps-10 pe-3 text-sm dark:border-slate-700 dark:bg-slate-900"
          />
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
        {isLoading ? (
          <Spinner />
        ) : isError ? (
          <p className="p-6 text-center text-red-600">
            تعذر تحميل الفئات: {error?.message}
          </p>
        ) : categories.length === 0 ? (
          <div className="p-12 text-center text-slate-500 dark:text-slate-400">
            <p className="font-medium">لا توجد فئات بعد</p>
            <p className="mt-1 text-sm">ابدأ بإضافة أول فئة منتج.</p>
          </div>
        ) : (
          <table className="w-full text-start text-sm">
            <thead className="bg-slate-50 text-slate-500 dark:bg-slate-800/50 dark:text-slate-400">
              <tr>
                <th className="px-4 py-3 font-medium">الصورة</th>
                <th className="px-4 py-3 font-medium">الاسم</th>
                <th className="px-4 py-3 font-medium"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {categories.map((category) => (
                <tr
                  key={category.id}
                  className="bg-white transition-opacity dark:bg-slate-900"
                  style={{ opacity: isFetching ? 0.6 : 1 }}
                >
                  <td className="px-4 py-3">
                    <img
                      src={category.image_url}
                      alt={category.name}
                      className="h-10 w-10 rounded-lg object-cover"
                    />
                  </td>
                  <td className="px-4 py-3 font-medium">{category.name}</td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <Link
                        to={`/categories/${category.id}/edit`}
                        className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                        aria-label="تعديل"
                      >
                        <HiOutlinePencil size={18} />
                      </Link>
                      <button
                        onClick={() => setPendingDelete(category)}
                        className="rounded-lg p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10"
                        aria-label="حذف"
                      >
                        <HiOutlineTrash size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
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

      <ConfirmDialog
        open={!!pendingDelete}
        title={`حذف "${pendingDelete?.name}"؟`}
        description="هذا الإجراء لا يمكن التراجع عنه."
        isConfirming={isDeleting}
        onConfirm={confirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  );
}