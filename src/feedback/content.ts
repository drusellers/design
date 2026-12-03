export type FeedbackTone = "info" | "success" | "warning" | "error";
export type Urgency = "polite" | "assertive";

export const toneLabels: Record<
	FeedbackTone,
	{ label: string; symbol: string }
> = {
	info: { label: "Information", symbol: "i" },
	success: { label: "Success", symbol: "✓" },
	warning: { label: "Warning", symbol: "!" },
	error: { label: "Error", symbol: "×" },
};
export const feedbackPlacements = [
	{
		pattern: "Inline",
		scope: "A field or action",
		persistence: "Keep it near the thing to fix or confirm.",
		announcement:
			"Announce the result when it changes; associate field errors with the input.",
	},
	{
		pattern: "Banner",
		scope: "The page or current task",
		persistence:
			"Keep unresolved problems visible. Don't let dismissal pretend to resolve them.",
		announcement:
			"Polite for context; assertive only when interruption is justified.",
	},
	{
		pattern: "Toast",
		scope: "A nonessential confirmation",
		persistence:
			"Brief message, not the only evidence. No automatic timeout in this demo.",
		announcement: "Polite. Don't move keyboard focus into it.",
	},
	{
		pattern: "Status label",
		scope: "A persistent record attribute",
		persistence: "Stay with the record; it isn't a notification.",
		announcement:
			"No live region by default. Announce a meaningful user-triggered update separately.",
	},
	{
		pattern: "Empty state",
		scope: "A collection or result set",
		persistence: "Explain what is missing and offer a relevant next step.",
		announcement: "Distinguish empty, unmatched, loading, and unavailable.",
	},
];

export interface BannerScenario {
	id: FeedbackTone;
	tone: FeedbackTone;
	title: string;
	message: string;
	blocksSaving: boolean;
	urgency: Urgency;
	dismissible: boolean;
}
export const bannerScenarios: BannerScenario[] = [
	{
		id: "info",
		tone: "info",
		title: "Review scheduled",
		message:
			"The next review is on Monday. You can keep working; no action is required here.",
		blocksSaving: false,
		urgency: "polite",
		dismissible: true,
	},
	{
		id: "warning",
		tone: "warning",
		title: "Sharing is paused",
		message:
			"Local demo saves remain available, but changes aren't shared with the team. Resolve the demo issue to restore sharing.",
		blocksSaving: false,
		urgency: "polite",
		dismissible: false,
	},
	{
		id: "error",
		tone: "error",
		title: "Workspace is read-only",
		message:
			"Saving is blocked in this example. Your current work isn't erased. Restore demo access before saving.",
		blocksSaving: true,
		urgency: "assertive",
		dismissible: false,
	},
];

export const reviewStatuses = [
	{
		id: "draft",
		label: "Draft",
		symbol: "○",
		description: "The review hasn't been submitted.",
	},
	{
		id: "review",
		label: "In review",
		symbol: "◐",
		description: "The review is waiting for an editor.",
	},
	{
		id: "approved",
		label: "Approved",
		symbol: "✓",
		description: "An editor has approved this example.",
	},
	{
		id: "paused",
		label: "Paused",
		symbol: "Ⅱ",
		description: "Work is paused until the owner resumes it.",
	},
];
