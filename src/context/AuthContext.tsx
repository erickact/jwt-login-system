import { useQueryClient } from "@tanstack/react-query";
import {
	createContext,
	type ReactNode,
	useCallback,
	useContext,
	useEffect,
	useState,
} from "react";
import { AUTH_LOGOUT_EVENT, tokenStore } from "@/lib/auth/tokenStore";
import type { LoginResponse, User } from "../types/auth.types";

const STORAGE_PREFIX = "jwt_login_";
const ACCESS_TOKEN_KEY = `${STORAGE_PREFIX}accessToken`;
const REFRESH_TOKEN_KEY = `${STORAGE_PREFIX}refreshToken`;
const USER_KEY = `${STORAGE_PREFIX}user`;

function clearStoredAuth() {
	localStorage.removeItem(ACCESS_TOKEN_KEY);
	localStorage.removeItem(REFRESH_TOKEN_KEY);
	localStorage.removeItem(USER_KEY);
}

interface AuthContextType {
	user: User | null;
	refreshToken: string | null;
	isAuthenticated: boolean;
	isLoading: boolean;
	login: (data: LoginResponse, rememberMe: boolean) => void;
	logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
	children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
	const [user, setUser] = useState<User | null>(null);
	const [refreshToken, setRefreshToken] = useState<string | null>(null);
	const [isLoading, setIsLoading] = useState(true);
	const queryClient = useQueryClient();

	const logout = useCallback(() => {
		setUser(null);
		setRefreshToken(null);

		tokenStore.clearTokens();

		clearStoredAuth();

		queryClient.clear();
	}, [queryClient]);

	useEffect(() => {
		try {
			const storedAccessToken = localStorage.getItem(ACCESS_TOKEN_KEY);
			const storedRefreshToken = localStorage.getItem(REFRESH_TOKEN_KEY);
			const storedUser = localStorage.getItem(USER_KEY);

			if (storedAccessToken && storedUser) {
				setUser(JSON.parse(storedUser));
				tokenStore.setAccessToken(storedAccessToken);
			}

			if (storedRefreshToken) {
				setRefreshToken(storedRefreshToken);
				tokenStore.setRefreshToken(storedRefreshToken);
			}
		} catch (error) {
			console.error("Error loading stored auth:", error);
			clearStoredAuth();
		} finally {
			setIsLoading(false);
		}

		const handleLogout = () => {
			logout();
		};

		window.addEventListener(AUTH_LOGOUT_EVENT, handleLogout);

		return () => {
			window.removeEventListener(AUTH_LOGOUT_EVENT, handleLogout);
		};
	}, [logout]);

	function login(data: LoginResponse, rememberMe: boolean) {
		setUser(data.user);
		setRefreshToken(data.refreshToken);

		tokenStore.setAccessToken(data.accessToken);
		tokenStore.setRefreshToken(data.refreshToken);

		if (rememberMe) {
			localStorage.setItem(ACCESS_TOKEN_KEY, data.accessToken);
			localStorage.setItem(REFRESH_TOKEN_KEY, data.refreshToken);
			localStorage.setItem(USER_KEY, JSON.stringify(data.user));
		} else {
			clearStoredAuth();
		}
	}

	const isAuthenticated = user !== null && tokenStore.getAccessToken() !== null;

	const value: AuthContextType = {
		user,
		refreshToken,
		isAuthenticated,
		isLoading,
		login,
		logout,
	};

	return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
	const context = useContext(AuthContext);

	if (context === undefined) {
		throw new Error("useAuth must be used within an AuthProvider");
	}

	return context;
}
