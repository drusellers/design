import { expect, test } from "@playwright/test";

test("typography compares leading independently from paragraph spacing", async ({
	page,
}) => {
	await page.goto("/tokens/typography");
	await expect(page.locator("main h2")).toHaveText([
		"Roles, not font names.",
		"The size scale",
		"Weight with purpose",
		"Tracking / letter spacing",
		"Leading / line spacing",
		"Space between paragraphs",
		"Clarity is a feature.",
	]);
	const leading = page.getByRole("region", {
		name: "Leading / line spacing",
	});
	const paragraphs = page.getByRole("region", {
		name: "Space between paragraphs",
	});
	await expect(leading).toBeVisible();
	await expect(paragraphs).toBeVisible();

	const samples = await page
		.locator(".rhythm-sample:not(.tracking-sample)")
		.evaluateAll((elements) =>
			elements.map((element) => {
				const style = getComputedStyle(element);
				return {
					leading: Number.parseFloat(style.lineHeight),
					gap: Number.parseFloat(style.rowGap),
					text: element.textContent,
				};
			}),
		);
	const [tight, reading, compact, spacious] = samples;
	expect(tight.leading).toBeLessThan(reading.leading);
	expect(tight.gap).toBe(reading.gap);
	expect(compact.leading).toBe(spacious.leading);
	expect(compact.gap).toBeLessThan(spacious.gap);
	expect(new Set(samples.map((sample) => sample.text)).size).toBe(1);

	const tracking = page.getByRole("region", {
		name: "Tracking / letter spacing",
	});
	await expect(tracking).toBeVisible();
	const trackingValues = await tracking
		.locator(".tracking-sample")
		.evaluateAll((elements) =>
			elements.map((element) => {
				const spacing = getComputedStyle(element).letterSpacing;
				if (spacing === "normal") {
					return 0;
				}
				return Number.parseFloat(spacing);
			}),
		);
	expect(trackingValues[0]).toBeLessThan(trackingValues[1]);
	expect(trackingValues[1]).toBe(0);
	expect(trackingValues[2]).toBeGreaterThan(trackingValues[1]);

	await page.setViewportSize({ width: 320, height: 800 });
	expect(
		await page.evaluate(
			() => document.documentElement.scrollWidth <= window.innerWidth,
		),
	).toBe(true);
});
