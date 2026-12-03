/** Guidance and review prompts, never a second registry of token values. */
export const accessibilityPrinciples = [
	{
		need: "Read it",
		foundation: "Readable text, contrast, and meaningful structure.",
		check:
			"Normal text ≥ 4.5:1; large text ≥ 3:1. Test every actual foreground/background pair, not a swatch in isolation.",
	},
	{
		need: "Reach it",
		foundation: "Keyboard operation and visible, unobscured focus.",
		check:
			"Tab and Shift+Tab follow the task. Enter activates links; native controls keep their expected keys. No positive tabindex or keyboard trap.",
	},
	{
		need: "Understand it",
		foundation: "Visible names, instructions, and predictable outcomes.",
		check:
			"Labels stay visible. A placeholder isn't a label. Name the action and keep meaning when color, icons, or styling disappear.",
	},
	{
		need: "Recover",
		foundation: "Associated errors and persistent recovery paths.",
		check:
			"Preserve edits, identify what failed, and offer a next step. Move focus deliberately; don't focus routine confirmations.",
	},
	{
		need: "Adapt",
		foundation: "Reflow, text enlargement, and system preferences.",
		check:
			"Test 320 CSS px, 200% text, forced colors, and reduced motion. Tables may scroll locally; the document shouldn't.",
	},
	{
		need: "Navigate the structure",
		foundation: "Native semantics, headings, landmarks, and relationships.",
		check:
			"Use buttons for actions, links for destinations, and real tables for comparisons. Announce meaningful changes, not every render.",
	},
];
