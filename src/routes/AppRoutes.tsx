import { Navigate, Route, Routes } from "react-router";
import { ProtectedRoute } from "@/components/guards/ProtectedRoute";
import { LoginPage } from "../pages/LoginPage";

export const AppRoutes = () => {
	return (
		<Routes>
			<Route path="/" element={<Navigate to="/login" replace />} />
			<Route path="/login" element={<LoginPage />} />
			<Route
				path="/dashboard"
				element={
					<ProtectedRoute>
						<div>Dashboard Page</div>
					</ProtectedRoute>
				}
			/>
		</Routes>
	);
};
