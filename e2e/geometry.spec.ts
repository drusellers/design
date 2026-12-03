import { expect, test } from "@playwright/test";

test("geometry compares the same content using four separation treatments", async ({
	page,
}) => {
	const errors: string[] = [];
	page.on("pageerror", (error) => errors.push(error.message));
	await page.goto("/");
	await page
		.getByRole("navigation", { name: "Foundations" })
		.getByRole("link", { name: "Borders, radius & elevation" })
		.click();
	await expect(page.locator("h1")).toHaveText("Structure before decoration.");
	const comparison = page.getByRole("table", {
		name: "Border and elevation comparison",
	});
	await expect(comparison.getByRole("row")).toHaveCount(5);
	await expect(comparison.locator(".geometry-card")).toHaveCount(8);
	const content = await comparison.locator(".geometry-card").allTextContents();
	expect(new Set(content).size).toBe(1);
	const before = await comparison
		.locator(".geometry-stage, .geometry-card")
		.evaluateAll((elements) =>
			elements.map((element) => {
				const style = getComputedStyle(element);
				return [
					style.backgroundColor,
					style.color,
					style.borderColor,
					style.boxShadow,
				];
			}),
		);
	await page
		.getByRole("combobox", { name: "Theme", exact: true })
		.selectOption("dark");
	const after = await comparison
		.locator(".geometry-stage, .geometry-card")
		.evaluateAll((elements) =>
			elements.map((element) => {
				const style = getComputedStyle(element);
				return [
					style.backgroundColor,
					style.color,
					style.borderColor,
					style.boxShadow,
				];
			}),
		);
	expect(after).toEqual(before);
	expect(errors).toEqual([]);
});

test("geometry settings use contextual tokens without changing global controls", async ({
	page,
}) => {
	await page.goto("/tokens/geometry");
	const panels = page.locator(".geometry-playground-pair .geometry-card");
	await expect(panels).toHaveCount(2);
	await expect(panels.first()).toHaveCSS("border-radius", "8px");
	await expect(panels.first()).toHaveCSS("box-shadow", "none");
	await page
		.getByRole("combobox", { name: "Panel border", exact: true })
		.selectOption("strong");
	await page
		.getByRole("combobox", { name: "Corner radius", exact: true })
		.selectOption("soft");
	await page
		.getByRole("combobox", { name: "Visual elevation", exact: true })
		.selectOption("overlay");
	for (const panel of await panels.all()) {
		await expect(panel).toHaveCSS("border-top-width", "2px");
		await expect(panel).toHaveCSS("border-radius", "16px");
		await expect(panel).not.toHaveCSS("box-shadow", "none");
		await expect(panel).toHaveCSS("z-index", "auto");
	}
	await expect(
		page.getByRole("button", { name: "Reset treatments" }),
	).toHaveCSS("border-radius", "4px");
	await page.getByRole("button", { name: "Reset treatments" }).click();
	await expect(panels.first()).toHaveCSS("border-top-width", "1px");
	await expect(panels.first()).toHaveCSS("border-radius", "8px");
	await expect(panels.first()).toHaveCSS("box-shadow", "none");
});

test("nested radius follows the actual inset and the matrix scrolls on mobile", async ({
	page,
}) => {
	await page.goto("/tokens/geometry");
	await expect(page.locator(".geometry-nested-repeated")).toHaveCSS(
		"border-radius",
		"16px",
	);
	await expect(page.locator(".geometry-nested-inner").last()).toHaveCSS(
		"border-radius",
		"7px",
	);
	await page
		.getByRole("combobox", { name: "Density", exact: true })
		.selectOption("compact");
	await expect(page.locator(".geometry-nested-inner").last()).toHaveCSS(
		"border-radius",
		"7px",
	);
	await page.setViewportSize({ width: 320, height: 780 });
	expect(
		await page.evaluate(
			() => document.documentElement.scrollWidth <= innerWidth,
		),
	).toBe(true);
	const matrix = page.getByRole("region", {
		name: "Scrollable structure comparison",
	});
	expect(
		await matrix.evaluate(
			(element) => element.scrollWidth > element.clientWidth,
		),
	).toBe(true);
});
