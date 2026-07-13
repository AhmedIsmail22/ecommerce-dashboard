import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/services/apiClient";

export type DashboardStats = {
  totalUsers: number;
  totalRevenue: number;
  activeSessions: number;
  revenueByMonth: { month: string; revenue: number }[];
};

async function fetchDashboardStats(): Promise<DashboardStats> {
  const { data } = await apiClient.get<DashboardStats>("/dashboard/stats");
  return data;
}

export function useDashboardStats() {
  const {
    data: stats,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["dashboardStats"],
    queryFn: fetchDashboardStats,
  });

  return { stats, isLoading, isError, error: error as Error | null };
}
