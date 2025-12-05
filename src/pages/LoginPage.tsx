import {
	Button,
	Checkbox,
	Field,
	Input,
	InputGroup,
	Stack,
} from "@chakra-ui/react";
import { zodResolver } from "@hookform/resolvers/zod";

import { Controller, useForm } from "react-hook-form";
import { LuLock, LuMail } from "react-icons/lu";
import { AuthLayout } from "@/components/layout/AuthLayout";
import { PasswordInput } from "@/components/ui/password-input";
import { type LoginSchema, loginSchema } from "../schemas/auth.schema";

export const LoginPage = () => {
	const {
		register,
		handleSubmit,
		formState: { errors, isSubmitting },
		control,
	} = useForm<LoginSchema>({
		resolver: zodResolver(loginSchema),
		defaultValues: { rememberMe: false },
	});

	const onSubmit = async (data: LoginSchema) => {
		console.log("Form data:", data);

		const response = await fetch("/api/login", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(data),
		});

		const result = await response.json();
		console.log("Login response:", result);
	};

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

					<Button
						type="submit"
						colorPalette="blue"
						w="full"
						loading={isSubmitting}
					>
						Sign In
					</Button>
				</Stack>
			</form>
		</AuthLayout>
	);
};
