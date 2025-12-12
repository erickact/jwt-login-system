import {
	Button,
	Checkbox,
	Field,
	Input,
	InputGroup,
	Stack,
} from "@chakra-ui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import type { AxiosError } from "axios";
import { Controller, useForm } from "react-hook-form";
import { LuLock, LuMail } from "react-icons/lu";
import { Navigate, useNavigate } from "react-router";
import { AuthLayout } from "@/components/layout/AuthLayout";
import { PasswordInput } from "@/components/ui/password-input";
import { useAuth } from "@/context/AuthContext";
import { useLoginMutation } from "@/hooks/auth/useLoginMutation";
import { type LoginSchema, loginSchema } from "../schemas/auth.schema";

export const LoginPage = () => {
	const { isAuthenticated, isLoading } = useAuth();
	const navigate = useNavigate();
	const loginMutation = useLoginMutation();

	const {
		register,
		handleSubmit,
		formState: { errors },
		control,
	} = useForm<LoginSchema>({
		resolver: zodResolver(loginSchema),
		defaultValues: { rememberMe: false },
	});

	const onSubmit = async (data: LoginSchema) => {
		try {
			await loginMutation.mutateAsync({
				email: data.email,
				password: data.password,
				rememberMe: data.rememberMe ?? false,
			});
			navigate("/dashboard", { replace: true });
		} catch (error) {
			console.error("Login failed:", error);
		}
	};

	if (isLoading) {
		return null;
	}

	if (isAuthenticated) {
		return <Navigate to="/dashboard" replace />;
	}

	return (
		<AuthLayout
			title="Welcome back"
			subtitle="Sign in to your account to continue"
		>
			<form onSubmit={handleSubmit(onSubmit)}>
				<Stack gap="4">
					<Field.Root invalid={!!errors.email}>
						<Field.Label>Email</Field.Label>
						<InputGroup startElement={<LuMail />}>
							<Input
								{...register("email")}
								placeholder="your@email.com"
								type="email"
							/>
						</InputGroup>
						<Field.ErrorText>{errors.email?.message}</Field.ErrorText>
					</Field.Root>
					<Field.Root invalid={!!errors.password}>
						<Field.Label>Password</Field.Label>
						<InputGroup startElement={<LuLock />}>
							<PasswordInput
								{...register("password")}
								placeholder="Enter your password"
							/>
						</InputGroup>
						<Field.ErrorText>{errors.password?.message}</Field.ErrorText>
					</Field.Root>

					<Controller
						control={control}
						name="rememberMe"
						render={({ field }) => (
							<Field.Root invalid={!!errors.rememberMe}>
								<Checkbox.Root
									checked={field.value}
									defaultChecked={field.value}
									onCheckedChange={({ checked }) => field.onChange(checked)}
								>
									<Checkbox.HiddenInput />
									<Checkbox.Control />
									<Checkbox.Label>Remember me</Checkbox.Label>
								</Checkbox.Root>
								<Field.ErrorText>{errors.rememberMe?.message}</Field.ErrorText>
							</Field.Root>
						)}
					/>
					{loginMutation.error && (
						<Field.Root invalid>
							<Field.ErrorText>
								{(() => {
									if (loginMutation.error instanceof Error) {
										if (
											"response" in loginMutation.error &&
											loginMutation.error.response
										) {
											const axiosError = loginMutation.error as AxiosError<{
												message: string;
											}>;
											if (axiosError.response?.data?.message) {
												return axiosError.response.data.message;
											}
										}
										return loginMutation.error.message;
									}
									return "Login failed";
								})()}
							</Field.ErrorText>
						</Field.Root>
					)}

					<Button
						type="submit"
						colorPalette="blue"
						w="full"
						loading={loginMutation.isPending}
					>
						Sign In
					</Button>
				</Stack>
			</form>
		</AuthLayout>
	);
};
