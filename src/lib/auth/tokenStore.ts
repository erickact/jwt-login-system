let accessToken: string | null = null;
let refreshToken: string | null = null;

const STORAGE_PREFIX = "jwt_login_";
const ACCESS_TOKEN_KEY = `${STORAGE_PREFIX}accessToken`;
const REFRESH_TOKEN_KEY = `${STORAGE_PREFIX}refreshToken`;

const LOGOUT_EVENT = "auth:logout";

export const tokenStore = {
	setAccessToken: (token: string | null) => {
		accessToken = token;
		if (token && localStorage.getItem(REFRESH_TOKEN_KEY)) {
			localStorage.setItem(ACCESS_TOKEN_KEY, token);
		}
	},

	getAccessToken: (): string | null => {
		return accessToken;
	},

	setRefreshToken: (token: string | null) => {
		refreshToken = token;
		if (token && localStorage.getItem(ACCESS_TOKEN_KEY)) {
			localStorage.setItem(REFRESH_TOKEN_KEY, token);
		}
	},

	getRefreshToken: (): string | null => {
		return refreshToken;
	},

	logout: () => {
		accessToken = null;
		refreshToken = null;
		window.dispatchEvent(new CustomEvent(LOGOUT_EVENT));
	},

	clearTokens: () => {
		accessToken = null;
		refreshToken = null;
	},
};

export const AUTH_LOGOUT_EVENT = LOGOUT_EVENT;
