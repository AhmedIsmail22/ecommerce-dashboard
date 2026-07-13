import { useTranslation } from "react-i18next";
import { HiChevronRight, HiChevronLeft } from "react-icons/hi";

type PaginationProps = {
  currentPage: number;
  lastPage: number;
  total: number;
  onPageChange: (page: number) => void;
};

export function Pagination({
  currentPage,
  lastPage,
  total,
  onPageChange,
}: PaginationProps) {
  const { t } = useTranslation();

  if (lastPage <= 1) return null;

  return (
    <div className="flex items-center justify-between border-t border-slate-200 px-2 pt-4 dark:border-slate-800">
      <p className="text-sm text-slate-500 dark:text-slate-400">
        {t("totalItems", { total })} — {t("pageOf", { current: currentPage, last: lastPage })}
      </p>
      <div className="flex gap-2">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage <= 1}
          className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:hover:bg-slate-800"
          aria-label={t("previousPage")}
        >
          <HiChevronRight size={18} />
        </button>
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage >= lastPage}
          className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:hover:bg-slate-800"
          aria-label={t("nextPage")}
        >
          <HiChevronLeft size={18} />
        </button>
      </div>
    </div>
  );
}
