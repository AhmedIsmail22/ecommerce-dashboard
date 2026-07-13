import { useTranslation } from "react-i18next";

export function StatusBadge({ status }: { status: "active" | "inactive" }) {
  const { t } = useTranslation();
  const isActive = status === "active";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
        isActive
          ? "bg-brand-light text-brand-dark"
          : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          isActive ? "bg-brand-primary" : "bg-slate-400"
        }`}
      />
      {isActive ? t("active") : t("inactive")}
    </span>
  );
}