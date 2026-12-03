export type Edge = "none" | "subtle" | "strong";
export type Corner = "square" | "small" | "rounded" | "soft";
export type Elevation = "flat" | "raised" | "overlay";

export const edgeOptions: { value: Edge; label: string }[] = [
	{ value: "none", label: "None" },
	{ value: "subtle", label: "Subtle" },
	{ value: "strong", label: "Strong" },
];
export const cornerOptions: { value: Corner; label: string }[] = [
	{ value: "square", label: "Square" },
	{ value: "small", label: "Small" },
	{ value: "rounded", label: "Rounded" },
	{ value: "soft", label: "Soft" },
];
export const elevationOptions: { value: Elevation; label: string }[] = [
	{ value: "flat", label: "Flat" },
	{ value: "raised", label: "Raised" },
	{ value: "overlay", label: "Overlay" },
];

/** Presets describe relationships, not token values. CSS owns all measurements. */
export const geometryPresets: {
	id: string;
	title: string;
	description: string;
	edge: Edge;
	corner: Corner;
	elevation: Elevation;
	filled: boolean;
}[] = [
	{
		id: "spacing",
		title: "Spacing only",
		description: "Alignment and whitespace do the grouping.",
		edge: "none",
		corner: "small",
		elevation: "flat",
		filled: false,
	},
	{
		id: "border",
		title: "Border",
		description: "A visible boundary, without implying height.",
		edge: "subtle",
		corner: "small",
		elevation: "flat",
		filled: false,
	},
	{
		id: "shadow",
		title: "Shadow only",
		description:
			"Depth without an outline. Notice how little the shadow helps in dark mode.",
		edge: "none",
		corner: "small",
		elevation: "raised",
		filled: false,
	},
	{
		id: "combined",
		title: "Combined",
		description:
			"A separate fill, border, and shadow. More emphasis, not automatically better.",
		edge: "subtle",
		corner: "small",
		elevation: "raised",
		filled: true,
	},
];
