import { expect, test } from "@playwright/test";

test("screen comparisons and calculator distinguish physical pixels from CSS area", async ({
	page,
}) => {
	const errors: string[] = [];
	page.on("pageerror", (error) => errors.push(error.message));
	await page.goto("/");
	await page
		.getByRole("navigation", { name: "Structure & usability" })
		.getByRole("link", { name: "Screen sizes & viewports" })
		.click();
	await expect(page.locator("h1")).toHaveText(
		"Design for the space, not the sticker.",
	);
	const table = page.getByRole("table", {
		name: "Screen resolution and CSS area examples",
	});
	await expect(table.getByRole("row")).toHaveCount(7);
	await expect(table.getByRole("row", { name: /^4K at 150%/ })).toContainText(
		"2560 × 1440",
	);
	await expect(table.getByRole("row", { name: /^5K at 200%/ })).toContainText(
		"2560 × 1440",
	);
	const estimate = page.locator(".screens-estimate-value");
	await expect(estimate).toHaveText("2560 × 1440");
	await page
		.getByRole("combobox", { name: "Screen example", exact: true })
		.selectOption("5k");
	await expect(estimate).toHaveText("2560 × 1440");
	await page
		.getByRole("combobox", { name: "Desktop page zoom", exact: true })
		.selectOption("2");
	await page
		.getByRole("combobox", { name: "Window width", exact: true })
		.selectOption("0.5");
	await expect(estimate).toHaveText("640 × 720");
	await page
		.getByRole("combobox", { name: "Theme", exact: true })
		.selectOption("dark");
	await expect(estimate).toHaveText("640 × 720");
	await page
		.getByRole("combobox", { name: "Screen example", exact: true })
		.selectOption("mobile");
	await expect(estimate).toHaveText("390 × 844");
	await expect(
		page.getByRole("combobox", { name: "Desktop page zoom", exact: true }),
	).toBeDisabled();
	await expect(
		page.getByRole("combobox", { name: "Effective scale", exact: true }),
	).toBeDisabled();
	expect(errors).toEqual([]);
});

test("live viewport values track resizing without stretching the document", async ({
	page,
}) => {
	await page.setViewportSize({ width: 2560, height: 1440 });
	await page.goto("/tokens/screens");
	await expect(page.locator('[data-reading="layout"]')).toHaveText(
		"2560 × 1440",
	);
	expect(
		await page
			.locator("#content")
			.evaluate((element) => element.getBoundingClientRect().width),
	).toBeLessThanOrEqual(1440);
	await page.setViewportSize({ width: 320, height: 780 });
	await expect(page.locator('[data-reading="layout"]')).toHaveText("320 × 780");
	expect(
		await page.evaluate(
			() => document.documentElement.scrollWidth <= innerWidth,
		),
	).toBe(true);
	const comparison = page.getByRole("region", {
		name: "Scrollable screen size comparison",
	});
	expect(
		await comparison.evaluate(
			(element) => element.scrollWidth > element.clientWidth,
		),
	).toBe(true);
	await page.addStyleTag({ content: "html { font-size: 125% !important; }" });
	await expect(page.locator('[data-reading="rem"]')).toHaveText("20 CSS px");
});

test("DPR does not multiply layout width, and pinch scale changes the visual viewport", async ({
	browser,
}) => {
	const context = await browser.newContext({
		viewport: { width: 390, height: 844 },
		deviceScaleFactor: 3,
		isMobile: true,
		hasTouch: true,
	});
	const page = await context.newPage();
	try {
		await page.goto("http://127.0.0.1:3100/tokens/screens");
		await expect(page.locator('[data-reading="layout"]')).toHaveText(
			"390 × 844",
		);
		await expect(page.locator('[data-reading="dpr"]')).toHaveText("3×");
		const session = await context.newCDPSession(page);
		// Chrome page-scale emulation exercises visual-viewport zoom, not desktop page zoom.
		await session.send("Emulation.setPageScaleFactor", { pageScaleFactor: 2 });
		await expect(page.locator('[data-reading="pinch"]')).toHaveText("2×");
		await expect(page.locator('[data-reading="layout"]')).toHaveText(
			"390 × 844",
		);
		await expect(page.locator('[data-reading="visual"]')).toHaveText(
			"195 × 422",
		);
	} finally {
		await context.close();
	}
});
