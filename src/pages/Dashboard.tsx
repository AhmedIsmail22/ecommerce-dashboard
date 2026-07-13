import { useTranslation } from "react-i18next";
import { useDashboardStats } from "@/features/dashboard/useDashboardStats";
import { StatCard } from "@/features/dashboard/StatCard";
import { RevenueChart } from "@/features/dashboard/RevenueChart";
import { Spinner } from "@/components/Spinner";

export function Dashboard() {
  const { t } = useTranslation();
  const { stats, isLoading, isError, error } = useDashboardStats();

  if (isLoading) return <Spinner />;

  if (isError) {
    return (
      <p className="rounded-lg bg-red-50 p-4 text-red-700 dark:bg-red-900/20 dark:text-red-400">
        {t("failedToLoadData")} {error?.message}
      </p>
    );
  }

  if (!stats) return null;

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold text-slate-800">{t("dashboard")}</h1>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        <StatCard label={t("totalUsers")} value={stats.totalUsers} />
        <StatCard label={t("totalRevenue")} value={`$${stats.totalRevenue.toLocaleString()}`} />
        <StatCard label={t("activeSessions")} value={stats.activeSessions} />
      </div>

      <RevenueChart data={stats.revenueByMonth} />
    </div>
  );
}
