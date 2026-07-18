import { useState, useCallback } from "react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  HiOutlinePlus,
  HiOutlinePencil,
  HiOutlineTrash,
  HiOutlineMenu,
} from "react-icons/hi";
import { useBanners } from "@/features/banners/useBanners";
import {
  useDeleteBanner,
  useToggleBannerStatus,
  useReorderBanners,
} from "@/features/banners/useBannerMutations";
import { Spinner } from "@/components/Spinner";
import { Pagination } from "@/components/Pagination";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { BannerModal } from "@/features/banners/BannerModal";
import type { Banner } from "@/features/banners/types";
import { useTranslation } from "react-i18next";

type Lang = "ar" | "en";

/**
 * Pulls the title/subtitle/button_text for whichever language the DASHBOARD
 * is currently displaying in — independent of whatever locale the backend
 * resolved `title`/`subtitle` to via Accept-Language. Falls back to the
 * flat fields only if no matching translation exists (shouldn't normally happen).
 */
function useLocalizedBanner(banner: Banner, lang: Lang) {
  const match = banner.translations?.find((tr) => tr.locale === lang);
  return {
    title: match?.title ?? banner.title ?? "",
    subtitle: match?.subtitle ?? banner.subtitle ?? "",
    button_text: match?.button_text ?? banner.button_text ?? "",
    image_url: lang === "ar" ? banner.image_url_ar : banner.image_url_en,
  };
}

function SortableRow({
  banner,
  lang,
  onEdit,
  onDelete,
  onToggle,
  isRtl,
  t,
}: {
  banner: Banner;
  lang: Lang;
  onEdit: () => void;
  onDelete: () => void;
  onToggle: () => void;
  isRtl: boolean;
  t: (key: string) => string;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: banner.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const localized = useLocalizedBanner(banner, lang);

  const formatDate = (date: string | null) => {
    if (!date) return "—";
    return new Date(date).toLocaleDateString(isRtl ? "ar" : "en", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <tr
      ref={setNodeRef}
      style={style}
      className="transition-opacity hover:bg-slate-50/40"
    >
      <td className="px-4 py-4">
        <button
          className="cursor-grab touch-none text-slate-400 hover:text-slate-600 active:cursor-grabbing"
          {...attributes}
          {...listeners}
        >
          <HiOutlineMenu size={18} />
        </button>
      </td>
      <td className="px-4 py-4">
        {localized.image_url ? (
          <img
            src={localized.image_url}
            alt={localized.title}
            className="h-12 w-20 rounded-lg object-cover border border-slate-100"
          />
        ) : (
          <div className="h-12 w-20 rounded-lg bg-slate-100" />
        )}
      </td>
      <td className="px-4 py-4 text-start font-medium text-slate-700">
        {localized.title}
      </td>
      <td className="px-4 py-4 text-center text-slate-600">
        {banner.sort_order}
      </td>
      <td className="px-4 py-4">
        <button
          dir="ltr"
          onClick={onToggle}
          className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
            banner.is_active ? "bg-brand-primary" : "bg-slate-300"
          }`}
        >
          <span
            className={`pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow ring-0 transition-transform ${
              banner.is_active ? "translate-x-5" : "translate-x-0"
            }`}
          />
        </button>
      </td>
      <td className="px-4 py-4 text-sm text-slate-500">
        {formatDate(banner.starts_at)}
      </td>
      <td className="px-4 py-4 text-sm text-slate-500">
        {formatDate(banner.ends_at)}
      </td>
      <td className="px-4 py-4">
        <div className="flex items-center gap-2">
          <button
            onClick={onEdit}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-brand-primary/40 text-brand-primary transition-colors hover:bg-brand-light"
            aria-label={t("edit")}
          >
            <HiOutlinePencil size={16} />
          </button>
          <button
            onClick={onDelete}
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-500 text-white transition-colors hover:bg-red-600"
            aria-label={t("delete")}
          >
            <HiOutlineTrash size={16} />
          </button>
        </div>
      </td>
    </tr>
  );
}

export function Banners() {
  const [page, setPage] = useState(1);
  const [pendingDelete, setPendingDelete] = useState<Banner | null>(null);
  const [modalBanner, setModalBanner] = useState<Banner | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [localBanners, setLocalBanners] = useState<Banner[] | null>(null);

  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === "ar";
  const lang: Lang = isRtl ? "ar" : "en";
  document.title = `${t("appName")} | ${t("banners")}`;

  const {
    banners: serverBanners,
    meta,
    isLoading,
    isError,
    error,
    isFetching,
  } = useBanners({ page, per_page: 15 });

  const displayBanners = localBanners ?? serverBanners;

  const { mutate: remove, isPending: isDeleting } = useDeleteBanner();
  const { mutate: toggleStatus } = useToggleBannerStatus();
  const { mutate: reorder } = useReorderBanners();

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event;
      if (!over || active.id === over.id) return;

      const oldIndex = displayBanners.findIndex((b) => b.id === active.id);
      const newIndex = displayBanners.findIndex((b) => b.id === over.id);
      const reordered = arrayMove(displayBanners, oldIndex, newIndex);

      const withOrder = reordered.map((b, i) => ({ ...b, sort_order: i }));
      setLocalBanners(withOrder);

      reorder({ banners: withOrder.map((b) => ({ id: b.id, sort_order: b.sort_order })) });
    },
    [displayBanners, reorder]
  );

  function confirmDelete() {
    if (!pendingDelete) return;
    remove(pendingDelete.id, {
      onSuccess: () => {
        setPendingDelete(null);
        setLocalBanners(null);
      },
    });
  }

  function handleToggle(id: number) {
    setLocalBanners((prev) => {
      if (!prev) return prev;
      return prev.map((b) =>
        b.id === id ? { ...b, is_active: !b.is_active } : b
      );
    });
    toggleStatus(id, {
      onError: () => setLocalBanners(null),
    });
  }

  function openCreateModal() {
    setModalBanner(null);
    setIsModalOpen(true);
  }

  function openEditModal(banner: Banner) {
    setModalBanner(banner);
    setIsModalOpen(true);
  }

  const localizedPendingDelete = pendingDelete
    ? useLocalizedBanner(pendingDelete, lang)
    : null;

  return (
    <div className="flex flex-col gap-6" dir={isRtl ? "rtl" : "ltr"}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl bg-white px-6 py-5 shadow-sm">
        <h1 className="text-base font-semibold text-slate-700 flex items-center gap-2">
          <span className="text-slate-400">|</span> {t("banners")}
        </h1>

        <button
          onClick={openCreateModal}
          className="flex items-center gap-2 rounded-lg bg-brand-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-primary/90"
        >
          <HiOutlinePlus size={18} />
          {t("addNewBanner")}
        </button>
      </div>

      <div className="overflow-hidden rounded-3xl bg-white shadow-sm">
        {isLoading ? (
          <div className="p-10">
            <Spinner />
          </div>
        ) : isError ? (
          <p className="p-6 text-center text-red-600">
            {t("errorLoadingBanners")}: {error?.message}
          </p>
        ) : displayBanners.length === 0 ? (
          <div className="p-12 text-center text-slate-500">
            <p className="font-medium">{t("noData")}</p>
            <p className="mt-1 text-sm">{t("noBannersMessage")}</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[800px]">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/50">
                  <th className="w-12 px-4 py-4"></th>
                  <th className="px-4 py-4 text-start font-medium text-slate-400">
                    {t("image")}
                  </th>
                  <th className="px-4 py-4 text-start font-medium text-slate-400">
                    {t("bannerTitle")}
                  </th>
                  <th className="px-4 py-4 text-center font-medium text-slate-400">
                    {t("bannerOrder")}
                  </th>
                  <th className="px-4 py-4 text-start font-medium text-slate-400">
                    {t("status")}
                  </th>
                  <th className="px-4 py-4 text-start font-medium text-slate-400">
                    {t("bannerStartsAt")}
                  </th>
                  <th className="px-4 py-4 text-start font-medium text-slate-400">
                    {t("bannerEndsAt")}
                  </th>
                  <th className="px-4 py-4 text-start font-medium text-slate-400">
                    {t("actions")}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100" style={{ opacity: isFetching && localBanners ? 0.6 : 1 }}>
                <DndContext
                  sensors={sensors}
                  collisionDetection={closestCenter}
                  onDragEnd={handleDragEnd}
                >
                  <SortableContext
                    items={displayBanners.map((b) => b.id)}
                    strategy={verticalListSortingStrategy}
                  >
                    {displayBanners.map((banner) => (
                      <SortableRow
                        key={banner.id}
                        banner={banner}
                        lang={lang}
                        onEdit={() => openEditModal(banner)}
                        onDelete={() => setPendingDelete(banner)}
                        onToggle={() => handleToggle(banner.id)}
                        isRtl={isRtl}
                        t={t}
                      />
                    ))}
                  </SortableContext>
                </DndContext>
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
          onPageChange={(p) => {
            setPage(p);
            setLocalBanners(null);
          }}
        />
      )}

      <BannerModal
        open={isModalOpen}
        banner={modalBanner}
        onClose={() => {
          setIsModalOpen(false);
          setLocalBanners(null);
        }}
      />

      <ConfirmDialog
        open={!!pendingDelete}
        title={`${t("delete")} "${localizedPendingDelete?.title ?? ""}"${isRtl ? "؟" : "?"}`}
        description={t("deleteConfirmationMessage")}
        confirmLabel={t("confirm")}
        isConfirming={isDeleting}
        onConfirm={confirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  );
}