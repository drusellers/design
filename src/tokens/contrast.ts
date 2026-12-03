export type Rgb = [number, number, number];

/** WCAG 2.x relative luminance for opaque, rendered sRGB channels (0–255). */
export function relativeLuminance(rgb: Rgb): number {
	const channels = rgb.map((channel) => {
		const value = channel / 255;
		if (value <= 0.04045) return value / 12.92;
		return ((value + 0.055) / 1.055) ** 2.4;
	});
	return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
}

export function contrastRatio(foreground: Rgb, background: Rgb): number {
	const first = relativeLuminance(foreground);
	const second = relativeLuminance(background);
	return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
}
