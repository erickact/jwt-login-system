import { axiosInstance } from "@/lib/api/axiosInstance";
import type { DashboardStats } from "@/types/auth.types";

export async function getDashboardStats(): Promise<DashboardStats> {
	const response = await axiosInstance.get<DashboardStats>("/dashboard/stats");
	return response.data;
}
