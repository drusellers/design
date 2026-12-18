import { Link } from "@tanstack/react-router";
import { defaultTableSearch } from "../tables/projects";

export function isComponentLab(pathname: string): boolean {
	return [
		"/controls",
		"/selects",
		"/collapsibles",
		"/info-panels",
		"/action-bars",
		"/navigation",
		"/selection",
		"/context-menus",
		"/pagination",
		"/patterns/forms",
		"/patterns/tables",
		"/patterns/feedback",
	].some((path) => pathname === path || pathname.startsWith(`${path}/`));
}

export function SpaceNavigation({ lab }: { lab: boolean }) {
	let philosophyCurrent: "location" | undefined;
	let labCurrent: "location" | undefined;
	if (lab) labCurrent = "location";
	else philosophyCurrent = "location";

	return (
		<nav className="space-navigation" aria-label="Workbench spaces">
			<Link
				to="/"
				activeOptions={{ exact: true }}
				data-selected={!lab}
				activeProps={{ "aria-current": philosophyCurrent }}
				inactiveProps={{ "aria-current": philosophyCurrent }}
			>
				Philosophy
			</Link>
			<Link
				to="/controls"
				data-selected={lab}
				activeProps={{ "aria-current": labCurrent }}
				inactiveProps={{ "aria-current": labCurrent }}
			>
				Component lab
			</Link>
		</nav>
	);
}

export function WorkbenchNavigation({ lab }: { lab: boolean }) {
	return (
		<aside className="sidebar" aria-label="Workbench navigation">
			<p className="eyebrow">
				{lab && "Component lab"}
				{!lab && "Philosophy"}
			</p>
			<p className="sidebar-description muted">
				{lab && "What we build with."}
				{!lab && "Why we design this way."}
			</p>
			<nav aria-label="Workbench reference">
				{!lab && (
					<Link to="/" activeOptions={{ exact: true }}>
						Overview
					</Link>
				)}
				<Link to="/tokens" activeOptions={{ exact: true }}>
					Token catalog
				</Link>
			</nav>
			{!lab && (
				<>
					<p className="eyebrow sidebar-section">01 / Foundations</p>
					<nav aria-label="Foundations">
						<Link to="/tokens/typography">Typography</Link>
						<Link to="/tokens/spacing">Spacing & density</Link>
						<Link to="/tokens/colors">Colors & meaning</Link>
						<Link to="/tokens/surfaces">Surfaces</Link>
						<Link to="/tokens/geometry">Borders, radius & elevation</Link>
					</nav>
					<p className="eyebrow sidebar-section">02 / Structure & usability</p>
					<nav aria-label="Structure & usability">
						<Link to="/tokens/hierarchy">Information hierarchy</Link>
						<Link to="/tokens/screens">Screen sizes & viewports</Link>
						<Link to="/tokens/containers">Containers</Link>
						<Link to="/tokens/navigation">Navigation & wayfinding</Link>
						<Link to="/tokens/accessibility">Accessibility</Link>
					</nav>
					<p className="eyebrow sidebar-section">03 / Guidance</p>
					<nav aria-label="Guidance">
						<Link to="/tokens/controls">Control principles</Link>
						<Link to="/patterns/card-overuse">Card overuse</Link>
					</nav>
				</>
			)}
			{lab && (
				<>
					<p className="eyebrow sidebar-section">01 / Components</p>
					<nav aria-label="Components">
						<Link to="/controls">Buttons & fields</Link>
						<Link to="/selects">Selects</Link>
						<Link to="/collapsibles">Collapsibles</Link>
						<Link to="/info-panels">Info panels</Link>
						<Link to="/action-bars">Action bars</Link>
						<Link to="/navigation">Navigation</Link>
						<Link to="/selection">Selection controls</Link>
						<Link to="/context-menus">Context menus</Link>
						<Link
							to="/pagination"
							search={{ page: 1 }}
							activeOptions={{ includeSearch: false }}
						>
							Pagination
						</Link>
					</nav>
					<p className="eyebrow sidebar-section">02 / Patterns</p>
					<nav aria-label="Patterns">
						<Link to="/patterns/forms">Forms</Link>
						<Link
							to="/patterns/tables"
							search={defaultTableSearch}
							activeOptions={{ includeSearch: false }}
						>
							Data tables
						</Link>
						<Link to="/patterns/feedback">Feedback & status</Link>
					</nav>
				</>
			)}
			<p className="sidebar-note muted">
				CSS is the source.
				<br />
				Specimens are the proof.
			</p>
		</aside>
	);
}
