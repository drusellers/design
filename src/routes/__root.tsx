import {
	createRootRoute,
	HeadContent,
	Outlet,
	Scripts,
} from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Workbench } from "../components/Workbench";
import stylesheet from "../styles/index.css?url";
import { themeBootScript } from "../themes/preference";

export const Route = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{ name: "viewport", content: "width=device-width, initial-scale=1" },
			{ title: "Design — a working vocabulary" },
			{
				name: "description",
				content:
					"A personal design workbench. CSS tokens, typography, and spacing, in practice.",
			},
		],
		links: [{ rel: "stylesheet", href: stylesheet }],
	}),
	shellComponent: RootDocument,
	component: () => (
		<Workbench>
			<Outlet />
		</Workbench>
	),
	notFoundComponent: () => <h1>Nothing here yet.</h1>,
});

function RootDocument({ children }: { children: ReactNode }) {
	return (
		<html lang="en" suppressHydrationWarning>
			<head>
				<script
					// biome-ignore lint/security/noDangerouslySetInnerHtml: Static, first-party theme bootstrap; no user input.
					dangerouslySetInnerHTML={{ __html: themeBootScript }}
				/>
				<HeadContent />
			</head>
			<body>
				{children}
				<Scripts />
			</body>
		</html>
	);
}
