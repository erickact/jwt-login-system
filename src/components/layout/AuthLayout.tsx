import { Box, Container, Heading, Text, VStack } from "@chakra-ui/react";

interface AuthLayoutProps {
	children: React.ReactNode;
	title: string;
	subtitle: string;
}

export function AuthLayout({ children, title, subtitle }: AuthLayoutProps) {
	return (
		<Box
			minH="100vh"
			bg="gray.50"
			display="flex"
			flexDirection="column"
			justifyContent="center"
			alignItems="center"
		>
			<Container maxW="md">
				<VStack mb="10">
					<Heading textAlign="center">{title}</Heading>
					<Text color="gray.500">{subtitle}</Text>
				</VStack>

				<Box bg="white" p={6} rounded="lg" boxShadow="md">
					{children}
				</Box>
			</Container>
		</Box>
	);
}
