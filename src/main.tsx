import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter } from "react-router";
import App from "./App.tsx";
import { Provider } from "./components/ui/provider";

const rootElement = document.getElementById("root");

if (!rootElement) {
	throw new Error("Failed to find the root element for React.");
}

createRoot(rootElement).render(
	<StrictMode>
		<Provider>
			<BrowserRouter>
				<App />
			</BrowserRouter>
		</Provider>
	</StrictMode>,
);
