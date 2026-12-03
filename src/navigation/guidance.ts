export const wayfindingQuestions = [
	{
		question: "Where can I go?",
		evidence: "Visible destinations, clear names, and an understandable scope.",
		mechanisms:
			"Primary navigation, section links, related destinations, and contents links.",
	},
	{
		question: "Where am I?",
		evidence:
			"A page title, a current-location marker, and the right surrounding context.",
		mechanisms:
			"Current section, breadcrumbs when hierarchy helps, and selected panel tabs.",
	},
	{
		question: "Where did I come from?",
		evidence:
			"Useful return context, when it is known. It isn't mandatory on every page.",
		mechanisms:
			"A named return to filtered results or optional recent history—not a breadcrumb pretending to be a click trail.",
	},
	{
		question: "Is it safe to continue?",
		evidence: "Readiness, unsaved-work state, consequences, and recovery.",
		mechanisms:
			"Validation, save state, a review step, or a loss-prevention decision at the point of risk. Not another navigation decoration.",
	},
];

export const navigationMechanisms = [
	{
		name: "Breadcrumbs",
		job: "Hierarchy: this place inside a larger place.",
		behavior:
			"Ancestor links; current location is text. Not the route you clicked through.",
	},
	{
		name: "Page / sub-nav tabs",
		job: "Sibling destinations within a section.",
		behavior:
			"Real links change the URL and support browser history, copying, and opening a new tab. Use aria-current, not tab roles.",
	},
	{
		name: "In-page tabs",
		job: "Related panels within the same view.",
		behavior:
			"Buttons with tab/panel relationships. Arrow focus and explicit activation; no page navigation or URL change in this example.",
	},
	{
		name: "Contents links",
		job: "Sections further down this document.",
		behavior:
			"Named anchors scroll and focus the target heading. Keep them distinct from sibling pages.",
	},
	{
		name: "Named return / adjacent section",
		job: "A predictable destination or useful sequence.",
		behavior:
			"Name the destination. Preserve relevant query context. A next-section link doesn't certify a task is complete.",
	},
];
