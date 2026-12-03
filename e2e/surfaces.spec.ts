import { expect, test } from "@playwright/test";

test("surfaces demonstrate independent themes, fixed gray, and measured contrast", async ({
	page,
}) => {
	const errors: string[] = [];
	page.on("pageerror", (error) => errors.push(error.message));
	await page.goto("/");
	await page.getByRole("link", { name: "Surfaces", exact: true }).click();
	await expect(page.locator("h1")).toHaveText(
		"A color needs somewhere to live.",
	);
	const results = page.locator(".surface-contrast-result");
	await expect(results).toHaveCount(4);
	await expect(results.first()).toContainText("meets 4.5:1");
	const text = await results.allTextContents();
	for (const index of [0, 2]) {
		expect(Number.parseFloat(text[index])).toBeGreaterThanOrEqual(4.5);
	}
	for (const index of [1, 3]) {
		expect(Number.parseFloat(text[index])).toBeLessThan(4.5);
		expect(text[index]).toContain("below 4.5:1");
	}

	const before = await page
		.locator(".surface-theme, .surface-contrast-patch")
		.evaluateAll((elements) =>
			elements.map((element) => {
				const style = getComputedStyle(element);
				return {
					background: style.backgroundColor,
					color: style.color,
					border: style.borderColor,
				};
			}),
		);
	const gray = await page
		.locator(".surface-gray-chip")
		.evaluateAll((elements) =>
			elements.map((element) => getComputedStyle(element).backgroundColor),
		);
	expect(gray[0]).toBe(gray[1]);
	const backgrounds = await page
		.locator(".surface-perception")
		.evaluateAll((elements) =>
			elements.map(
				(element) =>
					getComputedStyle(element.parentElement?.parentElement ?? element)
						.backgroundColor,
			),
		);
	expect(backgrounds[0]).not.toBe(backgrounds[1]);
	await page
		.getByRole("combobox", { name: "Theme", exact: true })
		.selectOption("dark");
	const after = await page
		.locator(".surface-theme, .surface-contrast-patch")
		.evaluateAll((elements) =>
			elements.map((element) => {
				const style = getComputedStyle(element);
				return {
					background: style.backgroundColor,
					color: style.color,
					border: style.borderColor,
				};
			}),
		);
	expect(after).toEqual(before);
	expect(errors).toEqual([]);
});

test("surface foregrounds stay readable across levels and mobile layout", async ({
	page,
}) => {
	await page.goto("/tokens/surfaces");
	const ratios = await page
		.locator(".surface-scene .surface-plane")
		.evaluateAll((elements) => {
			const canvas = document.createElement("canvas");
			canvas.width = 1;
			canvas.height = 1;
			const context = canvas.getContext("2d");
			if (!context) throw new Error("Canvas unavailable");
			function luminance(color: string) {
				if (!context) throw new Error("Canvas unavailable");
				context.fillStyle = color;
				context.fillRect(0, 0, 1, 1);
				const pixel = context.getImageData(0, 0, 1, 1).data;
				const channels = [pixel[0], pixel[1], pixel[2]].map((channel) => {
					const value = channel / 255;
					if (value <= 0.04045) return value / 12.92;
					return ((value + 0.055) / 1.055) ** 2.4;
				});
				return (
					channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722
				);
			}
			return elements.flatMap((element) => {
				const style = getComputedStyle(element);
				const background = luminance(style.backgroundColor);
				const colors = [
					style.color,
					style.getPropertyValue("--surface-secondary").trim(),
				];
				return colors.map((color) => {
					const foreground = luminance(color);
					return (
						(Math.max(foreground, background) + 0.05) /
						(Math.min(foreground, background) + 0.05)
					);
				});
			});
		});
	for (const ratio of ratios) expect(ratio).toBeGreaterThanOrEqual(4.5);
	await page.setViewportSize({ width: 320, height: 780 });
	expect(
		await page.evaluate(
			() => document.documentElement.scrollWidth <= innerWidth,
		),
	).toBe(true);
});
