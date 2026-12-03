import {
	createFileRoute,
	Link,
	Outlet,
	useRouterState,
} from "@tanstack/react-router";
import {
	type BreadcrumbAncestor,
	Breadcrumbs,
} from "../components/navigation/Breadcrumbs";
import { PageTabs } from "../components/navigation/PageTabs";
import { PageHeading } from "../components/PageHeading";
import stylesheet from "../styles/navigation-specimens.css?url";

export const Route = createFileRoute("/navigation")({
	head: () => ({
		meta: [{ title: "Navigation components — Design" }],
		links: [{ rel: "stylesheet", href: stylesheet }],
	}),
	component: NavigationLayout,
});

function NavigationLayout() {
	const pathname = useRouterState({
		select: (state) => state.location.pathname,
	});
	let current = "Navigation";
	if (pathname.endsWith("/activity")) current = "Activity";
	if (pathname.endsWith("/settings")) current = "Settings";
	const ancestors: BreadcrumbAncestor[] = [
		{
			id: "workbench",
			link: (
				<Link to="/" activeOptions={{ exact: true }}>
					Workbench
				</Link>
			),
		},
	];
	if (current !== "Navigation")
		ancestors.push({
			id: "navigation",
			link: (
				<Link to="/navigation" activeOptions={{ exact: true }}>
					Navigation
				</Link>
			),
		});
	return (
		<>
			<Breadcrumbs
				label="Workbench path"
				ancestors={ancestors}
				current={current}
			/>
			<PageHeading
				number="02"
				category="Components"
				title="Match the navigation to the promise."
			>
				Breadcrumbs locate a page. Sub-nav links move between sibling
				destinations. Panel tabs change the current view. Similar shapes do not
				make their behavior interchangeable.
			</PageHeading>
			<PageTabs
				label="Navigation sections"
				items={[
					{
						id: "overview",
						link: (
							<Link to="/navigation" activeOptions={{ exact: true }}>
								Overview
							</Link>
						),
					},
					{
						id: "activity",
						link: (
							<Link to="/navigation/activity" activeOptions={{ exact: true }}>
								Activity
							</Link>
						),
					},
					{
						id: "settings",
						link: (
							<Link to="/navigation/settings" activeOptions={{ exact: true }}>
								Settings
							</Link>
						),
					},
				]}
			/>
			<Outlet />
		</>
	);
}
