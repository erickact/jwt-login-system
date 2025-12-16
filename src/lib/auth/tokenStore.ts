let accessToken: string | null = null;

export const tokenStore = {
	setAccessToken: (token: string | null) => {
		accessToken = token;
	},

	getAccessToken: (): string | null => {
		return accessToken;
	},

	clearTokens: () => {
		accessToken = null;
	},
};
