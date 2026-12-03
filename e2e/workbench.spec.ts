import { readFileSync, writeFileSync } from "node:fs";
import { expect, test } from "@playwright/test";

test("sidebar separates reference, foundations, and structure without changing routes", async ({
	page,
}) => {
	await page.goto("/");
	const sidebar = page.getByRole("complementary", {
		name: "Workbench navigation",
	});
	for (const [name, labels] of Object.entries({
		"Workbench reference": ["Overview", "Token catalog"],
		Foundations: [
			"Typography",
			"Spacing & density",
			"Surfaces",
			"Borders, radius & elevation",
		],
		"Structure & usability": [
			"Information hierarchy",
			"Screen sizes & viewports",
			"Containers",
			"Navigation & wayfinding",
			"Accessibility",
		],
	})) {
		await expect(
			sidebar.getByRole("navigation", { name, exact: true }).getByRole("link"),
		).toHaveText(labels);
	}
	await sidebar
		.getByRole("navigation", { name: "Structure & usability" })
		.getByRole("link", { name: "Accessibility", exact: true })
		.click();
	await expect(page).toHaveURL("/tokens/accessibility");
	await expect(
		sidebar.getByRole("link", { name: "Accessibility", exact: true }),
	).toHaveAttribute("aria-current", "page");
});

test("routes render and hydrate without browser errors", async ({ page }) => {
	const errors: string[] = [];
	page.on("pageerror", (error) => errors.push(error.message));
	for (const path of [
		"/",
		"/tokens",
		"/tokens/typography",
		"/tokens/spacing",
	]) {
		const response = await page.goto(path);
		expect(response?.status()).toBe(200);
		await expect(page.locator("h1")).toBeVisible();
		await page
			.getByRole("combobox", { name: "Theme", exact: true })
			.selectOption("dark");
		await expect(page.locator(".workbench")).toHaveAttribute(
			"data-theme",
			"dark",
		);
	}
	expect(errors).toEqual([]);
});

test("catalog filters, copies declarations, and resolves actual context values", async ({
	page,
	context,
}) => {
	await context.grantPermissions(["clipboard-read", "clipboard-write"]);
	await page.goto("/tokens");
	await page.getByLabel("Find a token").fill("--panel-padding");
	const rows = page.locator(".token-row");
	await expect(rows).toHaveCount(3);
	await expect(rows.first().locator(".computed-value")).toHaveText("1.5rem");
	await page
		.getByRole("combobox", { name: "Density", exact: true })
		.selectOption("compact");
	await expect(rows.first().locator(".computed-value")).toHaveText("1rem");
	await rows
		.first()
		.getByRole("button", { name: "Copy declaration of --panel-padding" })
		.click();
	expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
		"--panel-padding: var(--space-6);",
	);
	await page.getByLabel("Find a token").fill("no-such-token");
	await expect(
		page.getByText("No tokens match.", { exact: false }),
	).toBeVisible();
});

test("nested specimens keep their density under a compact workbench", async ({
	page,
}) => {
	await page.goto("/tokens/spacing");
	await page
		.getByRole("combobox", { name: "Density", exact: true })
		.selectOption("compact");
	await expect(
		page.locator('.density-example[data-density="comfortable"]'),
	).toHaveCSS("padding-top", "24px");
	await expect(
		page.locator('.density-example[data-density="compact"]'),
	).toHaveCSS("padding-top", "16px");
	await page
		.getByRole("combobox", { name: "Theme", exact: true })
		.selectOption("dark");
	const workbenchColor = await page
		.locator(".workbench")
		.evaluate((element) => getComputedStyle(element).backgroundColor);
	expect(workbenchColor).not.toBe("rgba(0, 0, 0, 0)");
});

test("mobile pages have no document-level horizontal overflow", async ({
	page,
}) => {
	await page.setViewportSize({ width: 390, height: 844 });
	for (const path of [
		"/",
		"/tokens",
		"/tokens/typography",
		"/tokens/spacing",
	]) {
		await page.goto(path);
		expect(
			await page.evaluate(
				() => document.documentElement.scrollWidth <= window.innerWidth,
			),
		).toBe(true);
	}
});

test("editing token CSS updates both the catalog and the actual styles", async ({
	page,
}) => {
	const file = "src/styles/tokens/primitives.css";
	const original = readFileSync(file, "utf8");
	expect(original).toContain("--space-6: 1.5rem;");
	await page.goto("/tokens");
	// Exercise hot updates after hydration, not a source edit racing the initial SSR response.
	await expect(
		page.getByRole("combobox", { name: "Theme", exact: true }),
	).toBeEnabled();
	try {
		writeFileSync(
			file,
			original.replace("--space-6: 1.5rem;", "--space-6: 1.75rem;"),
		);
		const row = page.locator(".token-row").filter({
			has: page.getByRole("heading", { name: "--space-6", exact: true }),
		});
		await expect(row.locator(".token-values > code").first()).toHaveText(
			"1.75rem",
		);
		await expect(row.locator(".computed-value")).toHaveText("1.75rem");
		await page.goto("/tokens/spacing");
		await expect(
			page.locator('.density-example[data-density="comfortable"]'),
		).toHaveCSS("padding-top", "28px");
	} finally {
		writeFileSync(file, original);
	}
});
