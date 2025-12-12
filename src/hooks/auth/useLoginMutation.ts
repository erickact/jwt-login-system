import { type UseMutationResult, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/context/AuthContext";
import { loginApi } from "@/lib/api/loginApi";
import type { LoginCredentials, LoginResponse } from "../../types/auth.types";

export function useLoginMutation(): UseMutationResult<
	LoginResponse,
	Error,
	LoginCredentials
> {
	const { login } = useAuth();

	const mutation = useMutation<LoginResponse, Error, LoginCredentials>({
		mutationFn: loginApi,
		onSuccess: (data, variables) => {
			const rememberMe = variables.rememberMe ?? false;
			login(data, rememberMe);
		},
	});

	return mutation;
}
