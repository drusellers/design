import { expect, test } from "@playwright/test";
import { contrastRatio } from "../src/tokens/contrast";

for (const theme of ["light", "dark", "solarized-light", "solarized-dark"]) {
	for (const density of ["comfortable", "compact"]) {
		test(`alert color roles are readable in ${theme} ${density}`, async ({
			page,
		}) => {
			await page.goto("/patterns/feedback");
			await page
				.getByRole("combobox", { name: "Theme", exact: true })
				.selectOption(theme);
			await page
				.getByRole("combobox", { name: "Density", exact: true })
				.selectOption(density);
			const cards = page.locator(".feedback-meaning-grid .feedback-message");
			await expect(cards).toHaveCount(4);
			const colors = await cards.evaluateAll((elements) => {
				const canvas = document.createElement("canvas");
				canvas.width = 1;
				canvas.height = 1;
				const context = canvas.getContext("2d");
				function rgb(value: string): [number, number, number] {
					if (!context) throw new Error("Canvas unavailable");
					context.clearRect(0, 0, 1, 1);
					context.fillStyle = value;
					context.fillRect(0, 0, 1, 1);
					const pixel = context.getImageData(0, 0, 1, 1).data;
					if (pixel[3] !== 255)
						throw new Error("Expected opaque feedback color");
					return [pixel[0], pixel[1], pixel[2]];
				}
				return elements.map((element) => {
					const style = getComputedStyle(element);
					return {
						fg: rgb(style.color),
						bg: rgb(style.backgroundColor),
						border: rgb(style.borderColor),
					};
				});
			});
			for (const color of colors) {
				expect(contrastRatio(color.fg, color.bg)).toBeGreaterThanOrEqual(4.5);
				expect(contrastRatio(color.border, color.bg)).toBeGreaterThanOrEqual(3);
			}
			expect(new Set(colors.map((color) => color.border.join(","))).size).toBe(
				4,
			);
			await expect(cards.locator("[role=alert], [role=status]")).toHaveCount(0);
			await page.setViewportSize({ width: 320, height: 780 });
			expect(
				await page.evaluate(
					() => document.documentElement.scrollWidth <= innerWidth,
				),
			).toBe(true);
		});
	}
}
