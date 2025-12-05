import { Navigate, Route, Routes } from "react-router";
import { LoginPage } from "../pages/LoginPage";

export const AppRoutes = () => {
	return (
		<Routes>
			<Route path="/" element={<Navigate to="/login" replace />} />
			<Route path="/login" element={<LoginPage />} />
			<Route path="/dashboard" element={<div>Dashboard Page</div>} />
		</Routes>
	);
};
