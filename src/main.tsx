import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App.tsx";
import { Provider } from "./components/ui/provider";
import { AuthProvider } from "./context/AuthContext.tsx";

const queryClient = new QueryClient({
	defaultOptions: {
		queries: {
			refetchOnWindowFocus: false,
			retry: 1,
		},
	},
});

const rootElement = document.getElementById("root");

if (!rootElement) {
	throw new Error("Failed to find the root element for React.");
}

async function enableMocking() {
	if (import.meta.env.DEV) {
		const { worker } = await import("./mocks/browser");
		return worker.start();
	}
}

enableMocking().then(() => {
	createRoot(rootElement).render(
		<StrictMode>
			<QueryClientProvider client={queryClient}>
				<Provider>
					<BrowserRouter>
						<AuthProvider>
							<App />
						</AuthProvider>
					</BrowserRouter>
				</Provider>
			</QueryClientProvider>
		</StrictMode>,
	);
});
