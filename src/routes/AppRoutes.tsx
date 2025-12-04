import { Navigate, Route, Routes } from "react-router";

export const AppRoutes = () => {
	return (
		<Routes>
			<Route path="/" element={<Navigate to="/login" replace />} />
			<Route path="/login" element={<div>Login Page</div>} />
			<Route path="/dashboard" element={<div>Dashboard Page</div>} />
		</Routes>
	);
};
