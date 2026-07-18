import { useState } from "react";
import {
  HiOutlinePlus,
  HiOutlinePencil,
  HiOutlineTrash,
  HiOutlineSearch,
} from "react-icons/hi";
import { useProducts } from "@/features/products/useProducts";
import { useDeleteProduct } from "@/features/products/useProductMutations";
import { Spinner } from "@/components/Spinner";
import { Pagination } from "@/components/Pagination";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { ProductModal } from "@/features/products/ProductModal";
import type { Product } from "@/features/products/types";
import { useTranslation } from "react-i18next";

export function Products() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pendingDelete, setPendingDelete] = useState<Product | null>(null);
  const [modalProduct, setModalProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === "ar";
  document.title = t("appName") + " | " + t("products");

  const { products, meta, isLoading, isError, error, isFetching } = useProducts({
    search: search || undefined,
    page,
    per_page: 15,
  });

  const { mutate: remove, isPending: isDeleting } = useDeleteProduct();

  const getProductName = (item: Product | null) => {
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
    setModalProduct(null);
    setIsModalOpen(true);
  }

  function openEditModal(product: Product) {
    setModalProduct(product);
    setIsModalOpen(true);
  }

  function toggleSelectAll() {
    if (selectedIds.length === products.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(products.map((p) => p.id));
    }
  }

  function toggleSelect(id: number) {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  }

  function getTotalStock(product: Product) {
    if (product.variants && product.variants.length > 0) {
      return product.variants.reduce((sum, v) => sum + v.stock, 0);
    }
    return product.stock;
  }

  return (
    <div className="flex flex-col gap-6" dir={isRtl ? "rtl" : "ltr"}>
      <div className="flex flex-col gap-4 rounded-3xl bg-white px-6 py-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <h1 className="flex items-center gap-2 text-base font-semibold text-slate-700">
          <span className="text-slate-400">|</span> {t("products")}
        </h1>

        <div className="flex items-center gap-3">
          <button
            onClick={openCreateModal}
            className="flex items-center gap-2 rounded-lg bg-brand-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-primary/90"
          >
            <HiOutlinePlus size={18} />
            {t("addNewProduct")}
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
            {t("errorLoadingProducts")}: {error?.message}
          </p>
        ) : products.length === 0 ? (
          <div className="p-12 text-center text-slate-500">
            <p className="font-medium">{t("noData")}</p>
            <p className="mt-1 text-sm">{t("noProductsMessage")}</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px] text-sm">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/50">
                  <th className="px-6 py-4">
                    <input
                      type="checkbox"
                      checked={selectedIds.length === products.length && products.length > 0}
                      onChange={toggleSelectAll}
                      className="h-4 w-4 rounded border-slate-300 accent-brand-primary"
                    />
                  </th>
                  <th className="px-6 py-4 text-start font-medium text-slate-400">
                    {t("image")}
                  </th>
                  <th className="px-6 py-4 text-start font-medium text-slate-400">
                    {t("name")}
                  </th>
                  <th className="px-6 py-4 text-start font-medium text-slate-400">
                    {t("price")}
                  </th>
                  <th className="px-6 py-4 text-start font-medium text-slate-400">
                    {t("variantsCount")}
                  </th>
                  <th className="px-6 py-4 text-start font-medium text-slate-400">
                    {t("stockStatus")}
                  </th>
                  <th className="px-6 py-4 text-start font-medium text-slate-400">
                    {t("actions")}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {products.map((product) => {
                  const totalStock = getTotalStock(product);
                  const variantCount = product.variants?.length ?? 0;
                  const safeImages = Array.isArray(product.images) ? product.images : [];
                  return (
                    <tr
                      key={product.id}
                      className="transition-opacity hover:bg-slate-50/40"
                      style={{ opacity: isFetching ? 0.6 : 1 }}
                    >
                      <td className="px-6 py-4">
                        <input
                          type="checkbox"
                          checked={selectedIds.includes(product.id)}
                          onChange={() => toggleSelect(product.id)}
                          className="h-4 w-4 rounded border-slate-300 accent-brand-primary"
                        />
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex -space-x-2">
                          {safeImages.length > 0 ? (
                            safeImages.slice(0, 3).map((img) => (
                              <img
                                key={img.id}
                                src={img.url}
                                alt=""
                                className="h-10 w-10 rounded-full border-2 border-white object-cover"
                              />
                            ))
                          ) : (
                            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-300">
                              <HiOutlineSearch size={16} />
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-start font-medium text-slate-700">
                        {getProductName(product)}
                      </td>
                      <td className="px-6 py-4 text-start text-slate-600">
                        {Number(product.base_price ?? 0).toFixed(2)}
                      </td>
                      <td className="px-6 py-4 text-start text-slate-600">
                        {variantCount > 0 ? variantCount : "-"}
                      </td>
                      <td className="px-6 py-4 text-start">
                        {totalStock > 0 ? (
                          <span className="inline-flex items-center rounded-full bg-green-50 px-2.5 py-0.5 text-xs font-medium text-green-700">
                            {t("inStock")} ({totalStock})
                          </span>
                        ) : (
                          <span className="inline-flex items-center rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-medium text-red-700">
                            {t("outOfStock")}
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => openEditModal(product)}
                            className="flex h-9 w-9 items-center justify-center rounded-full border border-brand-primary/40 text-brand-primary transition-colors hover:bg-brand-light"
                            aria-label={t("edit")}
                          >
                            <HiOutlinePencil size={16} />
                          </button>
                          <button
                            onClick={() => setPendingDelete(product)}
                            className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-500 text-white transition-colors hover:bg-red-600"
                            aria-label={t("delete")}
                          >
                            <HiOutlineTrash size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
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

      <ProductModal
        open={isModalOpen}
        product={modalProduct}
        onClose={() => setIsModalOpen(false)}
      />

      <ConfirmDialog
        open={!!pendingDelete}
        title={`${t("delete")} "${getProductName(pendingDelete)}"${isRtl ? "؟" : "?"}`}
        description={t("deleteConfirmationMessage")}
        confirmLabel={t("confirm")}
        isConfirming={isDeleting}
        onConfirm={confirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  );
}
