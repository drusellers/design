import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { contrastRatio } from "../src/tokens/contrast";
import { setDensity } from "./helpers/appearance";

const themes = ["light", "dark", "solarized-light", "solarized-dark", "dtools"];

for (const density of ["comfortable", "compact"]) {
	test(`semantic colors follow every theme in ${density} without leaking into nested palettes`, async ({
		page,
	}) => {
		const errors: string[] = [];
		page.on("pageerror", (error) => errors.push(error.message));
		await page.emulateMedia({ colorScheme: "light" });
		await page.goto("/");
		await page
			.getByRole("navigation", { name: "Foundations" })
			.getByRole("link", { name: "Colors & meaning" })
			.click();
		await expect(page).toHaveURL("/tokens/colors");
		await expect(page).toHaveTitle("Colors & meaning — Design");
		await setDensity(page, density);
		const current = page.locator(".color-current .color-sample");
		const fixed = page.locator(".color-theme .color-sample");
		await expect(current).toHaveCount(5);
		await expect(fixed).toHaveCount(25);
		const fixedColors = await fixed.evaluateAll((elements) =>
			elements.map((element) => {
				const style = getComputedStyle(element);
				return [style.backgroundColor, style.color, style.borderColor];
			}),
		);
		const palettes: string[] = [];
		for (const theme of themes) {
			await page
				.getByRole("combobox", { name: "Theme", exact: true })
				.selectOption(theme);
			const colors = await current.evaluateAll((elements) => {
				const canvas = document.createElement("canvas");
				canvas.width = 1;
				canvas.height = 1;
				const context = canvas.getContext("2d");
				function rgb(value: string): [number, number, number] {
					if (!context) throw new Error("Canvas unavailable");
					if (!CSS.supports("color", value))
						throw new Error(`Invalid color: ${value}`);
					context.clearRect(0, 0, 1, 1);
					context.fillStyle = value;
					context.fillRect(0, 0, 1, 1);
					const pixel = context.getImageData(0, 0, 1, 1).data;
					if (pixel[3] !== 255) throw new Error("Expected opaque color");
					return [pixel[0], pixel[1], pixel[2]];
				}
				return elements.map((element) => {
					const style = getComputedStyle(element);
					return {
						role: element.getAttribute("data-color-intent"),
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
				5,
			);
			if (theme === "dtools") {
				const neutral = colors.find((color) => color.role === "neutral");
				const success = colors.find((color) => color.role === "success");
				if (!neutral || !success) throw new Error("Missing intent specimens");
				// Readability alone did not catch neutral sharing the green success fill.
				for (const rgb of [neutral.bg, neutral.fg, neutral.border]) {
					expect(Math.max(...rgb) - Math.min(...rgb)).toBeLessThanOrEqual(1);
				}
				for (const rgb of [success.bg, success.fg, success.border]) {
					expect(rgb[1] - Math.max(rgb[0], rgb[2])).toBeGreaterThanOrEqual(15);
				}
				expect(neutral.bg).not.toEqual(success.bg);
			}
			palettes.push(JSON.stringify(colors));
			const rendered = await current.evaluateAll((elements) =>
				elements.map((element) => {
					const style = getComputedStyle(element);
					return [style.backgroundColor, style.color, style.borderColor];
				}),
			);
			expect(rendered).toEqual(
				fixedColors.slice(
					themes.indexOf(theme) * 5,
					themes.indexOf(theme) * 5 + 5,
				),
			);
			expect(
				await fixed.evaluateAll((elements) =>
					elements.map((element) => {
						const style = getComputedStyle(element);
						return [style.backgroundColor, style.color, style.borderColor];
					}),
				),
			).toEqual(fixedColors);
			await expect(
				page.locator(
					".color-sample[role=alert], .color-sample[role=status], .color-sample[aria-live]",
				),
			).toHaveCount(0);
			await page.setViewportSize({ width: 320, height: 780 });
			expect(
				await page.evaluate(
					() => document.documentElement.scrollWidth <= innerWidth,
				),
			).toBe(true);
			const audit = await new AxeBuilder({ page })
				.include("main")
				.withTags(["wcag2a", "wcag2aa", "wcag21aa", "best-practice"])
				.analyze();
			expect(audit.violations).toEqual([]);
		}
		expect(new Set(palettes).size).toBe(5);
		await page
			.getByRole("combobox", { name: "Theme", exact: true })
			.selectOption("system");
		await page.emulateMedia({ colorScheme: "dark" });
		await expect(page.locator(".workbench")).toHaveAttribute(
			"data-theme",
			"dark",
		);
		await page.emulateMedia({ forcedColors: "active" });
		for (const label of [
			"Information",
			"Success",
			"Warning",
			"Danger / error",
			"Neutral",
		]) {
			await expect(current.getByText(label, { exact: true })).toBeVisible();
		}
		expect(errors).toEqual([]);
	});
}
