import { axiosInstance } from "@/lib/api/axiosInstance";
import type { LoginCredentials, LoginResponse } from "@/types/auth.types";

export async function loginApi(
	credentials: LoginCredentials,
): Promise<LoginResponse> {
	const response = await axiosInstance.post<LoginResponse>("/login", {
		email: credentials.email,
		password: credentials.password,
	});

	return response.data;
}
