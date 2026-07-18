import { useEffect, useState } from "react";
import {
  HiX,
  HiOutlinePlus,
  HiOutlineTrash,
  HiOutlinePencil,
  HiOutlinePhotograph,
} from "react-icons/hi";
import { useTranslation } from "react-i18next";
import { useCreateProduct, useUpdateProduct } from "./useProductMutations";
import { useCategories } from "@/features/categories/useCategories";
import { useProduct } from "./useProduct";
import type { Product, ProductVariant } from "./types";
import type { ProductFormValues, ProductVariantFormValues } from "./productsService";
import {
  useCreateVariant,
  useUpdateVariant,
  useDeleteVariant,
} from "./useProductMutations";

type ProductModalProps = {
  open: boolean;
  product: Product | null;
  onClose: () => void;
};

type Tab = "content" | "pricing" | "details";

export function ProductModal({ open, product, onClose }: ProductModalProps) {
  const isEdit = Boolean(product);
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === "ar";

  const [activeTab, setActiveTab] = useState<Tab>("content");
  const [nameEn, setNameEn] = useState("");
  const [nameAr, setNameAr] = useState("");
  const [descEn, setDescEn] = useState("");
  const [descAr, setDescAr] = useState("");
  const [price, setPrice] = useState<number>(0);
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null);
  const [status, setStatus] = useState<"active" | "inactive">("active");
  const [newImages, setNewImages] = useState<File[]>([]);
  const [existingImages, setExistingImages] = useState<
    { id: number; url: string; sort_order: number }[]
  >([]);
  const [showVariantForm, setShowingVariantForm] = useState(false);
  const [editingVariant, setEditingVariant] = useState<ProductVariant | null>(null);
  const [vNameEn, setVNameEn] = useState("");
  const [vNameAr, setVNameAr] = useState("");
  const [vSku, setVSku] = useState("");
  const [vPrice, setVPrice] = useState<number>(0);
  const [vStock, setVStock] = useState<number>(0);
  const [vStatus, setVStatus] = useState<"active" | "inactive">("active");

  const { product: fullProduct } = useProduct(isEdit ? product?.id : undefined);
  const { categories } = useCategories({ per_page: 100 });

  const createMutation = useCreateProduct();
  const updateMutation = useUpdateProduct(product?.id ?? 0);
  const createVariantMutation = useCreateVariant(product?.id ?? 0);
  const updateVariantMutation = useUpdateVariant(product?.id ?? 0, editingVariant?.id ?? 0);
  const deleteVariantMutation = useDeleteVariant(product?.id ?? 0);

  useEffect(() => {
    if (open && fullProduct) {
      setNameEn(fullProduct.translations?.find((tr) => tr.locale === "en")?.name ?? "");
      setNameAr(fullProduct.translations?.find((tr) => tr.locale === "ar")?.name ?? "");
      setDescEn(fullProduct.translations?.find((tr) => tr.locale === "en")?.description ?? "");
      setDescAr(fullProduct.translations?.find((tr) => tr.locale === "ar")?.description ?? "");
      setPrice(Number(fullProduct.base_price) || 0);
      
      // لن يظهر خطأ هنا الآن بعد تعريف الدالة في الأعلى 👇
      setSelectedCategoryId(fullProduct.category_id ?? null);
      
      setStatus(fullProduct.is_active ? "active" : "inactive");
      setExistingImages(fullProduct.images ? [fullProduct.images] : []);
      setNewImages([]);
    }
  }, [open, fullProduct]);

  useEffect(() => {
    if (open && !isEdit) {
      setNameEn("");
      setNameAr("");
      setDescEn("");
      setDescAr("");
      setPrice(0);
      setSelectedCategoryId([]);
      setStatus("active");
      setNewImages([]);
      setExistingImages([]);
    }
  }, [open, isEdit]);

  if (!open) return null;

  const isSaving = createMutation.isPending || updateMutation.isPending;
  const tabs: { key: Tab; label: string }[] = [
    { key: "content", label: t("contentTab") },
    { key: "pricing", label: t("pricingTab") },
    { key: "details", label: t("detailsTab") },
  ];

  function toggleCategory(id: number) {
    setSelectedCategoryId(id);
    // setSelectedCategoryId((prev) =>
    //   prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    // );
  }

  function handleNewImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (files) setNewImages((prev) => [...prev, ...Array.from(files)]);
    console.log("Image Is Upload : ", newImages);
    e.target.value = "";
  }

  function removeNewImage(index: number) {
    setNewImages((prev) => prev.filter((_, i) => i !== index));
  }

  function removeExistingImage(id: number) {
    setExistingImages((prev) => prev.filter((img) => img.id !== id));
  }

  function openVariantForm(variant?: ProductVariant) {
    if (variant) {
      setEditingVariant(variant);
      setVNameEn(variant.translations?.find((tr) => tr.locale === "en")?.name ?? "");
      setVNameAr(variant.translations?.find((tr) => tr.locale === "ar")?.name ?? "");
      setVSku(variant.sku);
      setVPrice(variant.price);
      setVStock(variant.stock);
      setVStatus(variant.status);
    } else {
      setEditingVariant(null);
      setVNameEn("");
      setVNameAr("");
      setVSku("");
      setVPrice(0);
      setVStock(0);
      setVStatus("active");
    }
    setShowingVariantForm(true);
  }

  function handleSaveVariant() {
    const values: ProductVariantFormValues = {
      name_en: vNameEn,
      name_ar: vNameAr,
      sku: vSku,
      price: vPrice,
      stock: vStock,
      status: vStatus,
    };
    if (editingVariant) {
      updateVariantMutation.mutate(values, { onSuccess: () => setShowingVariantForm(false) });
    } else {
      createVariantMutation.mutate(values, { onSuccess: () => setShowingVariantForm(false) });
    }
  }

  function handleDeleteVariant(variantId: number) {
    deleteVariantMutation.mutate(variantId);
  }

  function handleSubmit() {
  const values: ProductFormValues & { category_id?: number | null; is_active?: boolean } = {
    name_en: nameEn,
    name_ar: nameAr,
    description_en: descEn,
    description_ar: descAr,
    price,
    category_id: selectedCategoryId, // إرسال المعرّف الفردي هنا
    images: newImages,
    existing_image_ids: existingImages.map((img) => img.id).filter(Boolean) as number[],
    is_active: status === "active", // إذا كان الـ API يتوقع is_active بدلاً من status
  };
  
  if (isEdit) {
    updateMutation.mutate(values, { onSuccess: onClose });
  } else {
    createMutation.mutate(values, { onSuccess: onClose });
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
        className="flex max-h-[90vh] w-full max-w-3xl flex-col rounded-3xl bg-white shadow-xl"
        dir={isRtl ? "rtl" : "ltr"}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <h2 className="text-lg font-bold text-slate-800">
            {isEdit ? t("editProduct") : t("addNewProduct")}
          </h2>
          <button
            onClick={onClose}
            className="rounded-full p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
            aria-label={t("close")}
          >
            <HiX size={18} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 border-b border-slate-100 px-6">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
                activeTab === tab.key
                  ? "border-brand-primary text-brand-primary"
                  : "border-transparent text-slate-400 hover:text-slate-600"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {/* Content Tab */}
          {activeTab === "content" && (
            <div className="flex flex-col gap-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-600">
                  {t("nameEn")}
                </label>
                <input
                  dir="ltr"
                  placeholder={t("placeholderEn")}
                  className={inputClass}
                  value={nameEn}
                  onChange={(e) => setNameEn(e.target.value)}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-600">
                  {t("nameAr")}
                </label>
                <input
                  dir="rtl"
                  placeholder={t("placeholderAr")}
                  className={inputClass}
                  value={nameAr}
                  onChange={(e) => setNameAr(e.target.value)}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-600">
                  {t("descriptionEn")}
                </label>
                <textarea
                  dir="ltr"
                  rows={3}
                  className={inputClass}
                  value={descEn}
                  onChange={(e) => setDescEn(e.target.value)}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-600">
                  {t("descriptionAr")}
                </label>
                <textarea
                  dir="rtl"
                  rows={3}
                  className={inputClass}
                  value={descAr}
                  onChange={(e) => setDescAr(e.target.value)}
                />
              </div>
            </div>
          )}

          {/* Pricing Tab */}
          {activeTab === "pricing" && (
            <div className="flex flex-col gap-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-600">
                  {t("price")}
                </label>
                <input
                  type="number"
                  min={0}
                  step={0.01}
                  className={inputClass}
                  value={price}
                  onChange={(e) => setPrice(Number(e.target.value))}
                />
              </div>
            </div>
          )}

          {/* Details Tab */}
          {activeTab === "details" && (
            <div className="flex flex-col gap-5">
              {/* Status */}
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-600">
                  {t("status")}
                </label>
                <select
                  className={inputClass}
                  value={status}
                  onChange={(e) => setStatus(e.target.value as "active" | "inactive")}
                >
                  <option value="active">{t("active")}</option>
                  <option value="inactive">{t("inactive")}</option>
                </select>
              </div>

              {/* Categories */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-600">
                  {t("categories")}
                </label>
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => {
                    const catName =
                      cat.translations?.find((tr) => tr.locale === (isRtl ? "ar" : "en"))
                        ?.name ?? cat.name;
                    const isSelected = selectedCategoryId == cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => toggleCategory(cat.id)}
                        className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                          isSelected
                            ? "border-brand-primary bg-brand-primary text-white"
                            : "border-slate-200 bg-white text-slate-600 hover:border-brand-primary"
                        }`}
                      >
                        {catName}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Images */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-600">
                  {t("images")}
                </label>
                <div className="flex flex-wrap gap-3">
                  {existingImages.map((img) => (
                    <div key={img.id} className="relative h-24 w-24">
                      <img
                        src={img.url}
                        alt=""
                        className="h-full w-full rounded-xl object-cover border border-slate-100"
                      />
                      <button
                        type="button"
                        onClick={() => removeExistingImage(img.id)}
                        className="absolute -end-2 -top-2 rounded-full bg-red-500 p-1 text-white hover:bg-red-600"
                      >
                        <HiX size={12} />
                      </button>
                    </div>
                  ))}
                  {newImages.map((file, index) => (
                    <div key={`new-${index}`} className="relative h-24 w-24">
                      <img
                        src={URL.createObjectURL(file)}
                        alt=""
                        className="h-full w-full rounded-xl object-cover border border-slate-100"
                      />
                      <button
                        type="button"
                        onClick={() => removeNewImage(index)}
                        className="absolute -end-2 -top-2 rounded-full bg-red-500 p-1 text-white hover:bg-red-600"
                      >
                        <HiX size={12} />
                      </button>
                    </div>
                  ))}
                  <label className="flex h-24 w-24 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 transition-colors hover:border-brand-primary">
                    <HiOutlinePhotograph size={20} className="text-slate-400" />
                    <span className="mt-1 text-[10px] text-slate-400">{t("addImage")}</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/jpg,image/png,image/webp"
                      multiple
                      className="hidden"
                      onChange={handleNewImageUpload}
                    />
                  </label>
                </div>
              </div>

              {/* Variants */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label className="text-sm font-medium text-slate-600">
                    {t("variants")}
                  </label>
                  <button
                    type="button"
                    onClick={() => openVariantForm()}
                    className="flex items-center gap-1 rounded-lg bg-brand-primary px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-brand-primary/90"
                  >
                    <HiOutlinePlus size={14} />
                    {t("addVariant")}
                  </button>
                </div>

                {isEdit && fullProduct?.variants && fullProduct.variants.length > 0 && (
                  <div className="flex flex-col gap-2">
                    {fullProduct.variants.map((variant) => {
                      const vName =
                        variant.translations?.find((tr) => tr.locale === (isRtl ? "ar" : "en"))
                          ?.name ?? variant.name;
                      return (
                        <div
                          key={variant.id}
                          className="flex items-center justify-between rounded-xl border border-slate-100 px-4 py-3"
                        >
                          <div>
                            <p className="text-sm font-medium text-slate-700">{vName}</p>
                            <p className="text-xs text-slate-400">
                              {variant.sku} - {variant.stock} {t("inStock")}
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => openVariantForm(variant)}
                              className="flex h-8 w-8 items-center justify-center rounded-full border border-brand-primary/40 text-brand-primary transition-colors hover:bg-brand-light"
                              aria-label={t("edit")}
                            >
                              <HiOutlinePencil size={14} />
                            </button>
                            <button
                              onClick={() => handleDeleteVariant(variant.id)}
                              className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-500 text-white transition-colors hover:bg-red-600"
                              aria-label={t("delete")}
                            >
                              <HiOutlineTrash size={14} />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Inline Variant Form */}
                {showVariantForm && (
                  <div className="mt-3 rounded-xl border border-brand-primary/30 bg-brand-light/10 p-4">
                    <div className="flex flex-col gap-3">
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="mb-1 block text-xs font-medium text-slate-600">
                            {t("nameEn")}
                          </label>
                          <input
                            dir="ltr"
                            className={inputClass}
                            value={vNameEn}
                            onChange={(e) => setVNameEn(e.target.value)}
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-xs font-medium text-slate-600">
                            {t("nameAr")}
                          </label>
                          <input
                            dir="rtl"
                            className={inputClass}
                            value={vNameAr}
                            onChange={(e) => setVNameAr(e.target.value)}
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-3">
                        <div>
                          <label className="mb-1 block text-xs font-medium text-slate-600">
                            {t("sku")}
                          </label>
                          <input
                            className={inputClass}
                            value={vSku}
                            onChange={(e) => setVSku(e.target.value)}
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-xs font-medium text-slate-600">
                            {t("price")}
                          </label>
                          <input
                            type="number"
                            min={0}
                            className={inputClass}
                            value={vPrice}
                            onChange={(e) => setVPrice(Number(e.target.value))}
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-xs font-medium text-slate-600">
                            {t("stock")}
                          </label>
                          <input
                            type="number"
                            min={0}
                            className={inputClass}
                            value={vStock}
                            onChange={(e) => setVStock(Number(e.target.value))}
                          />
                        </div>
                      </div>
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setShowingVariantForm(false)}
                          className="rounded-lg px-4 py-2 text-sm font-medium text-slate-500 transition-colors hover:bg-slate-100"
                        >
                          {t("cancel")}
                        </button>
                        <button
                          type="button"
                          onClick={handleSaveVariant}
                          disabled={
                            createVariantMutation.isPending || updateVariantMutation.isPending
                          }
                          className="rounded-lg bg-brand-primary px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-primary/90 disabled:opacity-60"
                        >
                          {t("save")}
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex justify-center gap-3 border-t border-slate-100 px-6 py-4">
          <button
            onClick={onClose}
            className="rounded-xl px-6 py-2.5 text-sm font-medium text-slate-500 transition-colors hover:bg-slate-100"
          >
            {t("cancel")}
          </button>
          <button
            onClick={handleSubmit}
            disabled={isSaving}
            className="rounded-xl bg-brand-primary px-10 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-primary/90 disabled:opacity-60"
          >
            {isSaving ? t("saving") : t("save")}
          </button>
        </div>
      </div>
    </div>
  );
}
