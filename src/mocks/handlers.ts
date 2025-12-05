import { delay, HttpResponse, http } from "msw";
import type {
	LoginCredentials,
	LoginResponse,
	RefreshTokenResponse,
	User,
} from "../types/auth.types";

const TEST_USER: User = {
	id: "1",
	email: "test@example.com",
	name: "Test User",
	role: "user",
};

const VALID_CREDENTIALS = {
	email: "test@example.com",
	password: "password123",
};

const currentRefreshToken = "refresh-token-123";

export const handlers = [
	http.post("/api/login", async ({ request }) => {
		await delay(300);

		const { email, password } = (await request.json()) as LoginCredentials;

		if (
			email !== VALID_CREDENTIALS.email ||
			password !== VALID_CREDENTIALS.password
		) {
			return HttpResponse.json(
				{ message: "Invalid email or password" },
				{ status: 401 },
			);
		}

		const response: LoginResponse = {
			user: TEST_USER,
			accessToken: `access-token-${Date.now()}`,
			refreshToken: currentRefreshToken,
		};

		return HttpResponse.json(response);
	}),

	http.post("/api/refresh-token", async ({ request }) => {
		await delay(200);

		const { refreshToken } = (await request.json()) as { refreshToken: string };

		if (refreshToken !== currentRefreshToken) {
			return HttpResponse.json(
				{ message: "Invalid refresh token" },
				{ status: 401 },
			);
		}

		const response: RefreshTokenResponse = {
			accessToken: `access-token-${Date.now()}`,
			refreshToken: currentRefreshToken,
		};

		return HttpResponse.json(response);
	}),
];
