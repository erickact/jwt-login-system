import {
	Avatar,
	Box,
	Button,
	Card,
	Heading,
	Menu,
	Portal,
	Stack,
	Text,
} from "@chakra-ui/react";
import type { ComponentType } from "react";
import { LuArrowDown, LuArrowUp, LuChevronDown } from "react-icons/lu";
import { useNavigate } from "react-router";
import { useAuth } from "@/context/AuthContext";
import { useDashboardStats } from "@/hooks/dashboard/useDashboardStats";

export const DashboardPage = () => {
	const { user, logout } = useAuth();
	const navigate = useNavigate();
	const { data: stats, isLoading, error } = useDashboardStats();

	const handleLogout = () => {
		logout();
		navigate("/login", { replace: true });
	};

	const getInitials = (name: string) => {
		return name
			.split(" ")
			.map((n) => n[0])
			.join("")
			.toUpperCase()
			.slice(0, 2);
	};

	const formatApiRequests = (value: number) => {
		return value >= 1000
			? `${(value / 1000).toFixed(1)}K`
			: value.toLocaleString();
	};

	interface StatCardData {
		label: string;
		value: number | string;
		trend: {
			percentage: string;
			text: string;
			icon: ComponentType;
			color: string;
		};
	}

	const statCards: StatCardData[] = stats
		? [
				{
					label: "Total Users",
					value: stats.totalUsers,
					trend: {
						percentage: "12%",
						text: "from last month",
						icon: LuArrowUp,
						color: "green.500",
					},
				},
				{
					label: "Active Sessions",
					value: stats.activeSessions,
					trend: {
						percentage: "8%",
						text: "from last week",
						icon: LuArrowUp,
						color: "green.500",
					},
				},
				{
					label: "API Requests",
					value: formatApiRequests(stats.apiRequests),
					trend: {
						percentage: "3%",
						text: "from yesterday",
						icon: LuArrowDown,
						color: "red.500",
					},
				},
			]
		: [];

	return (
		<Box bg="gray.50" w="full" h="100vh">
			<Box
				w="100%"
				bg="white"
				px="8"
				py="5"
				borderBottom="1px solid"
				borderColor="gray.200"
			>
				<Box mx="auto">
					<Box
						display="flex"
						justifyContent="space-between"
						alignItems="center"
					>
						<Box>
							<Heading size="xl" fontWeight="bold">
								Dashboard
							</Heading>
						</Box>
						<Menu.Root positioning={{ placement: "bottom-end" }}>
							<Menu.Trigger asChild>
								<Button
									variant="ghost"
									display="flex"
									alignItems="center"
									gap="2"
								>
									<Avatar.Root size="sm" colorPalette="blue">
										<Avatar.Fallback>
											{user?.name ? getInitials(user.name) : "U"}
										</Avatar.Fallback>
									</Avatar.Root>
									<Text color="blue.700">{user?.name || user?.email}</Text>
									<LuChevronDown color="blue" />
								</Button>
							</Menu.Trigger>
							<Portal>
								<Menu.Positioner>
									<Menu.Content>
										<Menu.Item value="email" disabled>
											<Text fontSize="sm" color="gray.600">
												{user?.email}
											</Text>
										</Menu.Item>
										<Menu.Item
											value="logout"
											onClick={handleLogout}
											color="red.500"
										>
											Logout
										</Menu.Item>
									</Menu.Content>
								</Menu.Positioner>
							</Portal>
						</Menu.Root>
					</Box>
				</Box>
			</Box>

			<Box p="8" maxW="1200px" mx="auto">
				<Stack gap="7">
					<Box mb="3">
						<Heading size="2xl" fontWeight="bold" mb="2">
							Welcome back, {user?.name || "User"}!
						</Heading>
						<Text color="gray.600">
							Here's what's happening with your account today.
						</Text>
					</Box>

					{isLoading && <Text>Loading dashboard stats...</Text>}

					{error && (
						<Card.Root>
							<Card.Body>
								<Text color="red.500">
									Error loading dashboard:{" "}
									{error instanceof Error ? error.message : "Unknown error"}
								</Text>
							</Card.Body>
						</Card.Root>
					)}

					{stats && (
						<Stack direction="row" gap="6" flexWrap="wrap">
							{statCards.map((card) => {
								const TrendIcon = card.trend.icon;
								const displayValue =
									typeof card.value === "number"
										? card.value.toLocaleString()
										: card.value;

								return (
									<Card.Root key={card.label} flex="1" minW="200px" shadow="md">
										<Card.Body>
											<Stack gap="2">
												<Text fontSize="sm" color="gray.600">
													{card.label}
												</Text>
												<Heading size="2xl">{displayValue}</Heading>
												<Box
													display="flex"
													alignItems="center"
													gap="1"
													color={card.trend.color}
												>
													<TrendIcon />
													<Text fontSize="sm">
														{card.trend.percentage} {card.trend.text}
													</Text>
												</Box>
											</Stack>
										</Card.Body>
									</Card.Root>
								);
							})}
						</Stack>
					)}

					<Card.Root shadow="md" p="3">
						<Card.Body>
							<Stack gap="4">
								<Heading size="md">Quick Actions</Heading>
								<Text>
									Test the session expired modal by clicking the button below.
								</Text>
								<Button
									colorPalette="orange"
									alignSelf="flex-start"
									fontSize="md"
								>
									Simulate Session Expiry
								</Button>
							</Stack>
						</Card.Body>
					</Card.Root>
				</Stack>
			</Box>
		</Box>
	);
};
