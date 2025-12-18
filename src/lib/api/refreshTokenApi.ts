import axios from "axios";
import type { RefreshTokenResponse } from "@/types/auth.types";

const refreshAxiosInstance = axios.create({
	baseURL: "/api",
	headers: {
		"Content-Type": "application/json",
	},
});

export async function refreshTokenApi(
	refreshToken: string,
): Promise<RefreshTokenResponse> {
	const response = await refreshAxiosInstance.post<RefreshTokenResponse>(
		"/refresh-token",
		{ refreshToken },
	);
	return response.data;
}
