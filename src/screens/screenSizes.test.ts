import { expect, it } from "vitest";
import { estimateCssArea, screenPresets } from "./screenSizes";

it("distinguishes physical resolution from the estimated CSS area", () => {
	expect(
		estimateCssArea({
			panelWidth: 3840,
			panelHeight: 2160,
			effectiveScale: 1.5,
			pageZoom: 1,
			windowFraction: 1,
		}),
	).toEqual({ width: 2560, height: 1440 });
	expect(
		estimateCssArea({
			panelWidth: 5120,
			panelHeight: 2880,
			effectiveScale: 2,
			pageZoom: 1,
			windowFraction: 1,
		}),
	).toEqual({ width: 2560, height: 1440 });
});
it("models a narrower window and desktop page zoom independently", () => {
	expect(
		estimateCssArea({
			panelWidth: 5120,
			panelHeight: 2880,
			effectiveScale: 2,
			pageZoom: 2,
			windowFraction: 0.5,
		}),
	).toEqual({ width: 640, height: 720 });
});
it("keeps 5K and 5K2K distinct and has a nominal mobile example", () => {
	const phone = screenPresets.find((preset) => preset.id === "mobile");
	expect(phone).toBeDefined();
	if (phone)
		expect(
			estimateCssArea({ ...phone, pageZoom: 1, windowFraction: 1 }),
		).toEqual({ width: 390, height: 844 });
	expect(
		estimateCssArea({
			panelWidth: 5120,
			panelHeight: 2160,
			effectiveScale: 1.25,
			pageZoom: 1,
			windowFraction: 1,
		}),
	).toEqual({ width: 4096, height: 1728 });
});
it("rejects invalid model inputs instead of showing misleading arithmetic", () => {
	const valid = {
		panelWidth: 3840,
		panelHeight: 2160,
		effectiveScale: 1,
		pageZoom: 1,
		windowFraction: 1,
	};
	for (const value of [0, -1, Number.NaN, Number.POSITIVE_INFINITY]) {
		expect(() =>
			estimateCssArea({ ...valid, effectiveScale: value }),
		).toThrow();
	}
	expect(() => estimateCssArea({ ...valid, windowFraction: 2 })).toThrow();
});
