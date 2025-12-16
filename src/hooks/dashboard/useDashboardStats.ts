import { useQuery } from "@tanstack/react-query";
import { getDashboardStats } from "@/lib/api/dashboardApi";

export function useDashboardStats() {
	return useQuery({
		queryKey: ["dashboard", "stats"],
		queryFn: getDashboardStats,
		staleTime: 30000,
	});
}
