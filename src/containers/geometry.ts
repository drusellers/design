export interface ContainerGeometryInput {
	windowWidth: number;
	pageMaximum: number;
	readingMaximum: number;
	gutter: number;
}

/** Outer page includes its gutters; reading fits inside the remaining content box. */
export function containerGeometry(input: ContainerGeometryInput) {
	for (const value of Object.values(input)) {
		if (!Number.isFinite(value) || value < 0)
			throw new Error("Container dimensions must be finite and nonnegative.");
	}
	const pageWidth = Math.min(input.windowWidth, input.pageMaximum);
	const pageContentWidth = Math.max(0, pageWidth - 2 * input.gutter);
	const readingWidth = Math.min(input.readingMaximum, pageContentWidth);
	return {
		pageWidth,
		pageContentWidth,
		readingWidth,
		pageOffset: (input.windowWidth - pageWidth) / 2,
		readingOffset: (input.windowWidth - readingWidth) / 2,
	};
}
