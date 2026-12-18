import { projects } from "../tables/projects";

import { searchInstructions, siteOrigin } from "./discovery";

export { siteOrigin } from "./discovery";

/** Discovery summaries only. Page bodies and token values are never duplicated here. */
export const agentPages = [
	{
		path: "/",
		title: "Design workbench",
		summary:
			"Philosophy, foundations, CSS token architecture and component lab overview.",
	},
	{
		path: "/tokens",
		title: "Token catalog",
		summary:
			"Search CSS declarations, aliases, source locations, themes and density overrides. Authored values are not computed browser values.",
	},
	{
		path: "/tokens/typography",
		title: "Typography",
		summary:
			"Type roles, size, leading, tracking, weights and reading specimens.",
	},
	{
		path: "/tokens/typography/faces",
		title: "Font faces",
		summary:
			"Ten reference font specimens and editable comparisons; not final workbench font choices.",
	},
	{
		path: "/tokens/spacing",
		title: "Spacing and density",
		summary:
			"Spacing scale, semantic roles, nested comfortable and compact contexts.",
	},
	{
		path: "/tokens/colors",
		title: "Colors and meaning",
		summary:
			"Semantic information, success, warning, danger and neutral colors; Bootstrap conventions, Tailwind palettes and theme-aware CSS roles.",
	},
	{
		path: "/tokens/surfaces",
		title: "Surfaces",
		summary:
			"Light and dark compositions, perception, transparency and contrast.",
	},
	{
		path: "/tokens/geometry",
		title: "Borders, radius and elevation",
		summary: "Geometry roles, shadows, nested corners and scoped treatments.",
	},
	{
		path: "/tokens/screens",
		title: "Screen sizes and viewports",
		summary:
			"Mobile, 4K, 5K, scaling, zoom estimates and content-driven layouts.",
	},
	{
		path: "/tokens/containers",
		title: "Containers",
		summary:
			"Reading, Page and Screen layout roles, nested containers and window comparisons.",
	},
	{
		path: "/tokens/accessibility",
		title: "Accessibility",
		summary:
			"Keyboard access, focus, announcements, system preferences and human review limits.",
	},
	{
		path: "/tokens/navigation",
		title: "Navigation and wayfinding",
		summary:
			"Destinations, current location, return context and safe progression.",
	},
	{
		path: "/tokens/hierarchy",
		title: "Information hierarchy",
		summary: "Shared-content comparisons, type, spacing and action emphasis.",
	},
	{
		path: "/patterns/card-overuse",
		title: "Card overuse",
		summary:
			"Anti-pattern, quieter grouping alternatives and purposeful cards.",
	},
	{
		path: "/patterns/feedback",
		title: "Feedback and status",
		summary:
			"Inline errors, banners, toasts, persistent status, empty states and recovery.",
	},
	{
		path: "/selects",
		title: "Selects",
		summary: "Native selects with rich options and platform fallback.",
	},
	{
		path: "/collapsibles",
		title: "Collapsibles",
		summary:
			"Native disclosures with editable content and independent open states.",
	},
	{
		path: "/info-panels",
		title: "Info panels",
		summary: "Five theme-aware static intent panel specimens.",
	},
	{
		path: "/tokens/controls",
		title: "Control principles",
		summary:
			"Action versus navigation, field semantics, loading, disabled and read-only states, and token responsibilities.",
	},
	{
		path: "/controls",
		title: "Buttons and fields",
		summary:
			"Native buttons, links, text inputs, states and accessible interactions.",
	},
	{
		path: "/action-bars",
		title: "Action bars",
		summary:
			"Button groups, save/cancel, object actions and narrow-screen wrapping.",
	},
	{
		path: "/context-menus",
		title: "Context menus",
		summary:
			"Right-click and overflow actions, keyboard navigation and focus restoration.",
	},
	{
		path: "/pagination",
		title: "Pagination",
		summary:
			"Shareable page links, result ranges, and first- and last-page states.",
	},
	{
		path: "/selection",
		title: "Selection controls",
		summary:
			"Checkboxes, mixed state, radio groups, switches and dependent selects.",
	},
	{
		path: "/navigation",
		title: "Navigation components",
		summary:
			"Breadcrumbs, routed links, manual-activation tabs, contents anchors and named returns.",
	},
	{
		path: "/navigation/activity",
		title: "Navigation activity",
		summary:
			"Sibling destination showing URL, title, breadcrumbs and current-section markers.",
	},
	{
		path: "/navigation/settings",
		title: "Navigation settings",
		summary: "Sibling destination showing route-based wayfinding.",
	},
	{
		path: "/patterns/forms",
		title: "Forms",
		summary:
			"Settings form, grouping, schema validation, error recovery, simulated save and cancel.",
	},
	{
		path: "/patterns/tables",
		title: "Data tables",
		summary:
			"Fictional projects, search, sorting, URL filters, totals, loading and error states.",
	},
	...projects.map((project) => ({
		path: `/patterns/tables/${project.id}`,
		title: project.name,
		summary: `Fictional project specimen. ${project.description}`,
	})),
];

export function pageLinks(pages: typeof agentPages): string {
	return pages
		.map(
			(page) => `- [${page.title}](${siteOrigin}${page.path}): ${page.summary}`,
		)
		.join("\n");
}

export function llmsText(): string {
	return `# Design workbench

> A personal design reference: philosophy, CSS tokens, accessible components and interactive specimens.

## Reading this site

- Request any page URL with Accept: text/markdown for its server-rendered main content; HTML remains the default.
- Markdown is derived from the actual page, not a separate summary. Browser measurements and interaction-only states require a browser.
- CSS is the token source of truth. Preserve selectors, at-rules, aliases and density/theme overrides; do not flatten declarations or infer the cascade.
- /tokens.json exposes the same build-generated declaration catalog as /tokens. Authored values are not computed values.
- Examples use fictional data and local simulations. No account, authentication, production mutations, purchasing, or MCP service is available.
- Typography families and the personal palette are provisional. Reference fonts do not define workbench roles.

## Search

${searchInstructions}

GET ${siteOrigin}/.well-known/search?q={query}

## Pages

${pageLinks(agentPages)}

## Machine-readable resources

- [Token declarations](${siteOrigin}/tokens.json): JSON declarations with source and context.
- [Sitemap](${siteOrigin}/sitemap.xml): All public lesson and fictional project URLs.
- [Crawler policy](${siteOrigin}/robots.txt): Search and AI input are allowed; model training is not authorized.
`;
}

export function searchPages(query: string): typeof agentPages {
	const terms = query.toLocaleLowerCase("en-US").match(/[\p{L}\p{N}]+/gu) ?? [];
	if (terms.length === 0) return [];
	return agentPages
		.map((page) => {
			let score = 0;
			const title = page.title.toLocaleLowerCase("en-US");
			const haystack = `${page.path} ${page.summary}`.toLocaleLowerCase(
				"en-US",
			);
			for (const term of terms) {
				if (title.includes(term)) score += 3;
				if (haystack.includes(term)) score += 1;
			}
			return { page, score };
		})
		.filter((result) => result.score > 0)
		.sort((first, second) => second.score - first.score)
		.slice(0, 10)
		.map((result) => result.page);
}
