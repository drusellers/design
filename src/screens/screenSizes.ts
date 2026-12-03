export interface ScreenPreset {
	id: string;
	label: string;
	panelWidth: number;
	panelHeight: number;
	effectiveScale: number;
	mobile: boolean;
	note: string;
}
export const screenPresets: ScreenPreset[] = [
	{
		id: "mobile",
		label: "Phone example",
		panelWidth: 1170,
		panelHeight: 2532,
		effectiveScale: 3,
		mobile: true,
		note: "A nominal 390 × 844 logical area at 3×. Browser chrome and safe areas reduce usable space.",
	},
	{
		id: "4k",
		label: "4K UHD · 16:9",
		panelWidth: 3840,
		panelHeight: 2160,
		effectiveScale: 1.5,
		mobile: false,
		note: "At 150% effective scale, a full-screen area is approximately 2560 × 1440 CSS pixels.",
	},
	{
		id: "5k",
		label: "5K · 16:9",
		panelWidth: 5120,
		panelHeight: 2880,
		effectiveScale: 2,
		mobile: false,
		note: "At 200% effective scale, the nominal CSS area matches 4K at 150%.",
	},
	{
		id: "5k2k",
		label: "5K2K ultrawide",
		panelWidth: 5120,
		panelHeight: 2160,
		effectiveScale: 1.25,
		mobile: false,
		note: "Same physical width as this 5K example, but less height. At 125%, approximately 4096 × 1728 CSS pixels.",
	},
];

export interface ViewportEstimate {
	panelWidth: number;
	panelHeight: number;
	effectiveScale: number;
	pageZoom: number;
	windowFraction: number;
}

/** A teaching model, not device detection. Browser chrome and compositing are excluded. */
export function estimateCssArea(input: ViewportEstimate): {
	width: number;
	height: number;
} {
	for (const value of [
		input.panelWidth,
		input.panelHeight,
		input.effectiveScale,
		input.pageZoom,
		input.windowFraction,
	]) {
		if (!Number.isFinite(value) || value <= 0)
			throw new Error(
				"Dimensions and scale factors must be positive finite numbers.",
			);
	}
	if (input.windowFraction > 1)
		throw new Error("Window fraction cannot exceed the panel width.");
	const factor = input.effectiveScale * input.pageZoom;
	return {
		width: Math.round((input.panelWidth * input.windowFraction) / factor),
		height: Math.round(input.panelHeight / factor),
	};
}
export const screenComparisons = [
	{
		id: "phone",
		label: "Phone example",
		panelWidth: 1170,
		panelHeight: 2532,
		effectiveScale: 3,
		scaleLabel: "3× pixel mapping",
		implication:
			"Prioritize one task and preserve readable text and usable targets.",
	},
	{
		id: "4k100",
		label: "4K at 100%",
		panelWidth: 3840,
		panelHeight: 2160,
		effectiveScale: 1,
		scaleLabel: "100%",
		implication:
			"Plenty of CSS space; constrain prose rather than stretching every line.",
	},
	{
		id: "4k150",
		label: "4K at 150%",
		panelWidth: 3840,
		panelHeight: 2160,
		effectiveScale: 1.5,
		scaleLabel: "150%",
		implication: "The same nominal CSS area as the 5K example at 200%.",
	},
	{
		id: "4k200",
		label: "4K at 200%",
		panelWidth: 3840,
		panelHeight: 2160,
		effectiveScale: 2,
		scaleLabel: "200%",
		implication:
			"More physical detail than a 1080p panel, not automatically more layout space.",
	},
	{
		id: "5k200",
		label: "5K at 200%",
		panelWidth: 5120,
		panelHeight: 2880,
		effectiveScale: 2,
		scaleLabel: "200%",
		implication:
			"Sharper rendering can accompany exactly the same layout as 4K at 150%.",
	},
	{
		id: "5k2k125",
		label: "5K2K at 125%",
		panelWidth: 5120,
		panelHeight: 2160,
		effectiveScale: 1.25,
		scaleLabel: "125%",
		implication:
			"Extra width can support adjacent context. It doesn't require larger type.",
	},
];
export function formatArea(width: number, height: number): string {
	return `${width} × ${height}`;
}
