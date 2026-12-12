import {
	createRootRoute,
	HeadContent,
	Outlet,
	Scripts,
} from "@tanstack/react-router";
import type { ReactNode } from "react";
import {
	markdownHref,
	searchInstructions,
	siteOrigin,
} from "../agents/discovery";
import { Workbench } from "../components/Workbench";
import stylesheet from "../styles/index.css?url";
import { themeBootScript } from "../themes/preference";

export const Route = createRootRoute({
	head: ({ matches }) => ({
		meta: [
			{ charSet: "utf-8" },
			{ name: "viewport", content: "width=device-width, initial-scale=1" },
			{
				name: "agent:endpoint",
				content: `${siteOrigin}/.well-known/search?q={query}`,
			},
			{ name: "agent:instructions", content: searchInstructions },
			{ name: "agent:method", content: "GET" },
			{ name: "agent:documentation", content: `${siteOrigin}/llms.txt` },
			{ title: "Design — a working vocabulary" },
			{
				name: "description",
				content:
					"A personal design workbench. CSS tokens, typography, and spacing, in practice.",
			},
		],
		links: [
			{ rel: "stylesheet", href: stylesheet },
			{
				rel: "alternate",
				type: "text/markdown",
				title: "Markdown for agents",
				href: markdownHref(matches.at(-1)?.pathname ?? "/"),
			},
			{ rel: "service-doc", href: "/llms.txt", type: "text/plain" },
			{ rel: "sitemap", href: "/sitemap.xml", type: "application/xml" },
		],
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
