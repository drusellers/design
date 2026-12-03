import { expect, it } from "vitest";
import { contrastRatio, relativeLuminance } from "./contrast";

it("matches WCAG black, white, and identical-color reference values", () => {
	expect(relativeLuminance([0, 0, 0])).toBe(0);
	expect(relativeLuminance([255, 255, 255])).toBe(1);
	expect(contrastRatio([0, 0, 0], [255, 255, 255])).toBe(21);
	expect(contrastRatio([255, 255, 255], [0, 0, 0])).toBe(21);
	expect(contrastRatio([128, 128, 128], [128, 128, 128])).toBe(1);
});
it("uses linearized sRGB rather than raw channel brightness", () => {
	expect(contrastRatio([119, 119, 119], [255, 255, 255])).toBeCloseTo(4.478, 3);
});
