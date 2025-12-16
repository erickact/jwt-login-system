export type Role = "admin" | "user";

export interface User {
	id: string;
	email: string;
	name: string;
	role: Role;
}

export interface LoginCredentials {
	email: string;
	password: string;
	rememberMe: boolean;
}

export interface LoginResponse {
	user: User;
	accessToken: string;
	refreshToken: string;
}

export interface RefreshTokenResponse {
	accessToken: string;
	refreshToken: string;
}

export interface AuthState {
	user: User | null;
	isAuthenticated: boolean;
	isLoading: boolean;
}

export interface DashboardStats {
	totalUsers: number;
	activeSessions: number;
	apiRequests: number;
}
