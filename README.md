# JWT Login System (React + TypeScript)

This project is a **front‑end learning app** that shows how modern authentication works using **JWT access tokens + refresh tokens**, with a fully mocked backend powered by **MSW (Mock Service Worker)**.

It implements:
- A login form with validation (`React Hook Form` + `Zod`)
- Protected routes (`React Router v7`)
- Token storage (in‑memory + optional `localStorage` “Remember me”)
- Axios instance with:
  - Request interceptor to attach the access token
  - Response interceptor to handle `401`, call `/refresh-token`, update tokens, and retry the original request once
- Dashboard page that loads stats with **React Query** and is protected by JWT

---

## Tech Stack

- **Vite + React + TypeScript**
- **React Router v7** – SPA routing + protected routes
- **Chakra UI** – UI components and layout
- **React Hook Form + Zod** – form handling and validation
- **Axios** – custom instance + interceptors
- **React Query** – data fetching, caching and mutations
- **MSW (Mock Service Worker)** – mocked `/login`, `/refresh-token` and `/dashboard/stats` endpoints
- **Biome + ESLint** – formatting and linting

---

## Authentication & Refresh Token Flow (High‑Level)

1. **Login**
   - The login form calls `useLoginMutation`, which sends a `POST /login` request.
   - The MSW `/api/login` handler returns `{ user, accessToken, refreshToken }`.
   - `AuthContext.login` stores:
     - `user` and `refreshToken` in React state
     - tokens in `tokenStore` (in‑memory)
     - optionally in `localStorage` when “Remember me” is checked.

2. **Using the access token**
   - All API calls use `axiosInstance`.
   - A **request interceptor** reads the access token from `tokenStore` and sets:
     - `Authorization: Bearer <accessToken>` on every request.

3. **Token expiration (mocked)**
   - The MSW handler for `GET /api/dashboard/stats` extracts the timestamp from the token
     (e.g. `access-token-<timestamp>`) and computes its age.
   - If the token is older than a small threshold (e.g. 5 seconds), the handler returns:
     - `401 { message: "Token expired" }`.

4. **Silent refresh**
   - The **response interceptor** in `axiosInstance` sees the `401` and, if this is the first retry:
     - Calls `refreshTokenApi(refreshToken)` → `POST /refresh-token`.
     - On success, updates access/refresh tokens in `tokenStore`.
     - Updates the `Authorization` header on the original request.
     - Retries the original request once with the new token.
   - If the refresh fails or there is no refresh token, it calls `tokenStore.logout()`.

5. **Logout & session cleanup**
   - `tokenStore.logout()` clears in‑memory tokens and dispatches a browser event (`auth:logout`).
   - `AuthContext` listens to that event and:
     - Clears React auth state (`user`, `refreshToken`).
     - Clears persisted tokens from `localStorage`.
     - Clears the React Query cache.

This gives you a full **“silent refresh”** experience: when the access token expires, the app automatically refreshes it and retries the failed request without the user doing anything.

---

## Running the Project

```bash
pnpm install      # or npm install / yarn install
pnpm dev          # start Vite dev server (default: http://localhost:5173)
```

The dev server automatically:
- Starts MSW (`enableMocking()` in `main.tsx`), so all API calls go to the mocked backend.
- Wraps the app with:
  - `AuthProvider` (auth context)
  - `QueryClientProvider` (React Query)
  - `BrowserRouter` (routing)
  - Chakra UI provider.

---

## Test Credentials

The MSW `login` handler accepts a single test user:

- **Email**: `test@example.com`
- **Password**: `password123`

Any other credentials will return `401 Invalid email or password`.

---

## How to Manually Test Token Expiration & Refresh

1. **Login**
   - Go to `/login` and sign in with the test credentials.
   - You are redirected to `/dashboard`, which loads stats via `GET /api/dashboard/stats`.

2. **Wait for the token to expire**
   - The mock marks tokens older than a few seconds as expired.
   - Simply wait ~10–30 seconds.

3. **Trigger a new protected request**
   - Refresh the `/dashboard` page or navigate back to it so that React Query refetches.

4. **Observe the flow in DevTools**
   - Open **DevTools → Network (Fetch/XHR)**:
     - First `GET /api/dashboard/stats` → `401` (token expired).
     - Then `POST /api/refresh-token` → `200` (refresh succeeds).
     - Finally another `GET /api/dashboard/stats` → `200` (retried with new token).
   - In the **Console**, you’ll see logs from:
     - The MSW handler (`Token expired: Age: ...`)
     - The Axios interceptor (`401 detected, attempting token refresh...`, etc.).

---

## Project Structure (Simplified)

- `src/context/AuthContext.tsx` – auth state, login/logout, “remember me”, React Query cache cleanup.
- `src/lib/auth/tokenStore.ts` – in‑memory storage for access/refresh tokens + global logout event.
- `src/lib/api/axiosInstance.ts` – configured Axios instance with request/response interceptors.
- `src/lib/api/loginApi.ts` / `refreshTokenApi.ts` / `dashboardApi.ts` – API helpers.
- `src/mocks/handlers.ts` – MSW handlers for `/login`, `/refresh-token`, `/dashboard/stats`.
- `src/pages/LoginPage.tsx` – login UI with React Hook Form + Zod.
- `src/pages/DashboardPage.tsx` – protected dashboard using React Query + Chakra UI cards.
- `src/components/guards/ProtectedRoute.tsx` – redirects unauthenticated users to `/login`.

---

## Scripts

From `package.json`:

- **`pnpm dev`** – start Vite dev server.
- **`pnpm build`** – type‑check and build for production.
- **`pnpm preview`** – preview the production build.
- **`pnpm format`** – format code with Biome.
- **`pnpm lint` / `pnpm check`** – lint/check code with Biome.
