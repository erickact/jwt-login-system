import axios, { type AxiosError, type InternalAxiosRequestConfig } from "axios";
import { tokenStore } from "@/lib/auth/tokenStore";
import { refreshTokenApi } from "./refreshTokenApi";

export const axiosInstance = axios.create({
	baseURL: "/api",
	headers: {
		"Content-Type": "application/json",
	},
});

axiosInstance.interceptors.request.use((config) => {
	const token = tokenStore.getAccessToken();

	if (token) {
		config.headers.Authorization = `Bearer ${token}`;
	}

	return config;
});

axiosInstance.interceptors.response.use(
	(response) => response,
	async (error: AxiosError) => {
		const originalRequest = error.config as InternalAxiosRequestConfig & {
			_retry?: boolean;
		};

		if (error.response?.status === 401 && !originalRequest._retry) {
			originalRequest._retry = true;

			console.log("🔄 401 detected, attempting token refresh...");

			const refreshToken = tokenStore.getRefreshToken();

			if (!refreshToken) {
				console.log("❌ No refresh token available, logging out...");
				tokenStore.logout();
				return Promise.reject(error);
			}

			try {
				console.log("🔄 Calling /refresh-token endpoint...");
				const response = await refreshTokenApi(refreshToken);

				tokenStore.setAccessToken(response.accessToken);
				tokenStore.setRefreshToken(response.refreshToken);

				console.log(
					"✅ Token refreshed successfully, retrying original request...",
				);

				if (originalRequest.headers) {
					originalRequest.headers.Authorization = `Bearer ${response.accessToken}`;
				}

				return axiosInstance(originalRequest);
			} catch (refreshError) {
				console.log("❌ Token refresh failed, logging out...");
				tokenStore.logout();
				return Promise.reject(refreshError);
			}
		}

		return Promise.reject(error);
	},
);
