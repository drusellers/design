import { describe, expect, it } from "vitest";
import { containerGeometry } from "./geometry";

describe("container geometry", () => {
	it("leaves extra window width outside the capped page", () => {
		expect(
			containerGeometry({
				windowWidth: 4096,
				pageMaximum: 1440,
				readingMaximum: 672,
				gutter: 24,
			}),
		).toEqual({
			pageWidth: 1440,
			pageContentWidth: 1392,
			readingWidth: 672,
			pageOffset: 1328,
			readingOffset: 1712,
		});
	});
	it("shrinks page and reading below their ceilings and reserves both gutters", () => {
		expect(
			containerGeometry({
				windowWidth: 390,
				pageMaximum: 1440,
				readingMaximum: 672,
				gutter: 24,
			}),
		).toEqual({
			pageWidth: 390,
			pageContentWidth: 342,
			readingWidth: 342,
			pageOffset: 0,
			readingOffset: 24,
		});
	});
	it("never gives reading more room than the page content box", () => {
		expect(
			containerGeometry({
				windowWidth: 900,
				pageMaximum: 600,
				readingMaximum: 1000,
				gutter: 32,
			}).readingWidth,
		).toBe(536);
		expect(
			containerGeometry({
				windowWidth: 20,
				pageMaximum: 1440,
				readingMaximum: 672,
				gutter: 24,
			}).readingWidth,
		).toBe(0);
	});
	it("rejects invalid dimensions", () => {
		for (const windowWidth of [-1, Number.NaN, Number.POSITIVE_INFINITY]) {
			expect(() =>
				containerGeometry({
					windowWidth,
					pageMaximum: 1440,
					readingMaximum: 672,
					gutter: 24,
				}),
			).toThrow();
		}
	});
});
