import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, type TestInfo, test } from "@playwright/test";
import { accessibilityRoutes } from "./accessibilityRoutes";

const themes = ["light", "dark", "solarized-light", "solarized-dark"];

async function scan(
	page: Page,
	path: string,
	theme: string,
	testInfo: TestInfo,
) {
	let builder = new AxeBuilder({ page });
	// Only two labeled, nonessential, deliberately failing contrast illustrations.
	// surfaces.spec.ts independently verifies their expected low ratios.
	if (path === "/tokens/surfaces")
		builder = builder.exclude(
			'.surface-contrast-patch[data-pairing="incorrect"]',
		);
	const results = await builder
		.withTags([
			"wcag2a",
			"wcag2aa",
			"wcag21a",
			"wcag21aa",
			"wcag22aa",
			"best-practice",
		])
		.analyze();
	await testInfo.attach(`axe-${theme}`, {
		body: JSON.stringify(
			{
				path,
				theme,
				violations: results.violations,
				incomplete: results.incomplete,
			},
			null,
			2,
		),
		contentType: "application/json",
	});
	expect
		.soft(
			results.violations.map((violation) => ({
				id: violation.id,
				count: violation.nodes.length,
				examples: violation.nodes.slice(0, 4).map((node) => ({
					target: node.target,
					reason: node.failureSummary,
				})),
			})),
			`${path} / ${theme}`,
		)
		.toEqual([]);
}

for (const path of accessibilityRoutes) {
	test(`automated accessibility review: ${path}`, async ({
		page,
	}, testInfo) => {
		test.setTimeout(90000);
		await page.goto(path);
		await expect(
			page.getByRole("combobox", { name: "Theme", exact: true }),
		).toBeEnabled();
		await page.evaluate(() => document.fonts.ready);
		for (const theme of themes) {
			await page
				.getByRole("combobox", { name: "Theme", exact: true })
				.selectOption(theme);
			await scan(page, path, theme, testInfo);
		}
	});
}

test("automated accessibility review: invalid form state", async ({
	page,
}, testInfo) => {
	await page.goto("/patterns/forms");
	await page.getByLabel("Workspace name", { exact: true }).fill("");
	await page.getByRole("button", { name: "Save changes", exact: true }).click();
	await expect(page.locator(".forms-error-summary")).toBeFocused();
	for (const theme of themes) {
		await page
			.getByRole("combobox", { name: "Theme", exact: true })
			.selectOption(theme);
		await scan(page, "/patterns/forms — invalid", theme, testInfo);
	}
});

test("automated accessibility review: blocking banner and open toast", async ({
	page,
}, testInfo) => {
	await page.goto("/patterns/feedback");
	await page
		.getByRole("combobox", { name: "Banner scenario", exact: true })
		.selectOption("error");
	await page.getByRole("button", { name: "Show page banner" }).click();
	await page.getByRole("button", { name: "Show confirmation toast" }).click();
	await expect(
		page.getByRole("region", { name: "Confirmation toast", exact: true }),
	).toBeVisible();
	for (const theme of themes) {
		await page
			.getByRole("combobox", { name: "Theme", exact: true })
			.selectOption(theme);
		await scan(
			page,
			"/patterns/feedback — blocking banner and toast",
			theme,
			testInfo,
		);
	}
});

test("automated accessibility review: local note tab", async ({
	page,
}, testInfo) => {
	await page.goto("/navigation");
	await page.getByRole("tab", { name: "Local note", exact: true }).click();
	await page
		.getByRole("textbox", { name: "Example note", exact: true })
		.fill("An unsaved panel-state example");
	for (const theme of themes) {
		await page
			.getByRole("combobox", { name: "Theme", exact: true })
			.selectOption(theme);
		await scan(page, "/navigation — local note panel", theme, testInfo);
	}
});

test("automated accessibility review: unsaved-work decision", async ({
	page,
}, testInfo) => {
	await page.goto("/tokens/navigation");
	await page
		.getByRole("textbox", { name: "Project label", exact: true })
		.fill("A local edit");
	await page
		.getByRole("button", { name: "Continue to review", exact: true })
		.click();
	await expect(
		page.getByRole("heading", {
			name: "Your edits haven't been saved.",
			exact: true,
		}),
	).toBeFocused();
	for (const theme of themes) {
		await page
			.getByRole("combobox", { name: "Theme", exact: true })
			.selectOption(theme);
		await scan(page, "/tokens/navigation — unsaved decision", theme, testInfo);
	}
});

test("automated accessibility review: invalid selection groups", async ({
	page,
}, testInfo) => {
	await page.goto("/selection");
	await page.getByRole("checkbox", { name: "Email", exact: true }).uncheck();
	await page
		.getByRole("button", {
			name: "Clear timing for validation demo",
			exact: true,
		})
		.click();
	await page
		.getByRole("button", { name: "Save preferences", exact: true })
		.click();
	await expect(page.locator(".selection-error-summary")).toBeFocused();
	for (const theme of themes) {
		await page
			.getByRole("combobox", { name: "Theme", exact: true })
			.selectOption(theme);
		await scan(page, "/selection — invalid groups", theme, testInfo);
	}
});

test("automated accessibility review: immediate switch on", async ({
	page,
}, testInfo) => {
	await page.goto("/selection");
	await page
		.getByRole("switch", { name: "Include completed projects", exact: true })
		.check();
	for (const theme of themes) {
		await page
			.getByRole("combobox", { name: "Theme", exact: true })
			.selectOption(theme);
		await scan(page, "/selection — switch on", theme, testInfo);
	}
});
