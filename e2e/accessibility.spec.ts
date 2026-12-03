import { expect, test } from "@playwright/test";

import { accessibilityRoutes as routes } from "./accessibilityRoutes";

test("skip link, disclosure, announcement, and page navigation work from the keyboard", async ({
	page,
}) => {
	await page.goto("/tokens/accessibility");
	await expect(
		page.getByRole("combobox", { name: "Theme", exact: true }),
	).toBeEnabled();
	await page.keyboard.press("Tab");
	await expect(
		page.getByRole("link", { name: "Skip to content" }),
	).toBeFocused();
	await page.keyboard.press("Enter");
	await expect(page.getByRole("main")).toBeFocused();
	await page.keyboard.press("Tab");
	await expect(
		page.getByRole("region", {
			name: "Scrollable accessibility foundation guide",
		}),
	).toBeFocused();
	await page.keyboard.press("Tab");
	const disclosure = page.getByRole("button", {
		name: "Review details",
		exact: true,
	});
	await expect(disclosure).toBeFocused();
	await page.keyboard.press("Space");
	await expect(disclosure).toHaveAttribute("aria-expanded", "true");
	await expect(disclosure).toBeFocused();
	await expect(
		page.getByRole("heading", { name: "Before the review", exact: true }),
	).toBeVisible();
	await page.keyboard.press("Space");
	await expect(page.locator("#accessibility-review-details")).toBeHidden();
	await page.keyboard.press("Tab");
	const action = page.getByRole("button", { name: "Mark example ready" });
	await expect(action).toBeFocused();
	await expect(page.getByRole("status")).toBeEmpty();
	await page.keyboard.press("Enter");
	await expect(action).toBeFocused();
	await expect(page.getByRole("status")).toHaveText(
		"Example review marked ready. Nothing was sent or persisted.",
	);
	await expect(page.locator("[data-accessibility-confirmation]")).toHaveText(
		"Example review marked ready. Nothing was sent or persisted.",
	);
	await page.keyboard.press("Tab");
	await expect(
		page.getByRole("link", { name: "Open workspace settings", exact: true }),
	).toBeFocused();
	await page.keyboard.press("Enter");
	await expect(
		page.getByRole("form", { name: "Workspace settings" }),
	).toBeVisible();
	await expect(page.getByRole("main")).toBeFocused();
	expect(
		await page
			.locator("[tabindex]")
			.evaluateAll((elements) =>
				elements.some(
					(element) => Number(element.getAttribute("tabindex")) > 0,
				),
			),
	).toBe(false);
});

test("all routes reflow at 320 CSS px without document overflow", async ({
	page,
}) => {
	await page.setViewportSize({ width: 320, height: 800 });
	for (const path of routes) {
		await page.goto(path);
		await expect(
			page.getByRole("combobox", { name: "Theme", exact: true }),
		).toBeEnabled();
		expect(
			await page.evaluate(
				() => document.documentElement.scrollWidth <= innerWidth + 1,
			),
			path,
		).toBe(true);
	}
});

test("all routes tolerate 200% root text and WCAG text-spacing overrides", async ({
	page,
}) => {
	await page.setViewportSize({ width: 1280, height: 900 });
	for (const path of routes) {
		await page.goto(path);
		await expect(
			page.getByRole("combobox", { name: "Theme", exact: true }),
		).toBeEnabled();
		await page.addStyleTag({
			content:
				"html { font-size: 200% !important; } * { line-height: 1.5 !important; letter-spacing: .12em !important; word-spacing: .16em !important; } p { margin-block-end: 2em !important; }",
		});
		expect(
			await page.evaluate(
				() => document.documentElement.scrollWidth <= innerWidth + 1,
			),
			path,
		).toBe(true);
		if (path === "/patterns/forms") {
			expect(
				await page
					.locator(".forms-composition")
					.evaluate(
						(element) =>
							getComputedStyle(element).gridTemplateColumns.split(" ").length,
					),
			).toBe(1);
		}
		const clipped = await page
			.locator("button:visible, input:visible, select:visible")
			.evaluateAll((elements) =>
				elements
					.filter((element) => element.clientHeight + 1 < element.scrollHeight)
					.map((element) => element.outerHTML.slice(0, 180)),
			);
		expect(clipped, path).toEqual([]);
	}
});

test("forced colors preserve native controls and system preferences are reported without motion", async ({
	page,
}) => {
	await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" });
	await page.goto("/tokens/accessibility");
	await expect(
		page.getByText("Reduced motion requested", { exact: true }),
	).toBeVisible();
	await expect(
		page.getByText("Forced colors active", { exact: true }),
	).toBeVisible();
	for (const theme of ["light", "dark", "solarized-light", "solarized-dark"]) {
		const select = page.getByRole("combobox", { name: "Theme", exact: true });
		await select.selectOption(theme);
		await expect(select).toHaveCSS("appearance", "auto");
		const button = page.getByRole("button", {
			name: "Review details",
			exact: true,
		});
		await button.focus();
		await page.keyboard.press("Space");
		await expect(button).toBeFocused();
		const focus = await button.evaluate((element) => {
			const style = getComputedStyle(element);
			return {
				width: Number.parseFloat(style.outlineWidth),
				style: style.outlineStyle,
				color: style.outlineColor,
			};
		});
		expect(focus.width).toBeGreaterThanOrEqual(2);
		expect(focus.style).not.toBe("none");
		expect(focus.color).not.toBe("rgba(0, 0, 0, 0)");
	}
	const running = await page.evaluate(
		() =>
			document
				.getAnimations()
				.filter((animation) => animation.playState === "running").length,
	);
	expect(running).toBe(0);
	await page.emulateMedia({
		forcedColors: "none",
		reducedMotion: "no-preference",
	});
	await expect(
		page.getByText("No reduced-motion preference reported", { exact: true }),
	).toBeVisible();
	await expect(
		page.getByText("Forced colors not active", { exact: true }),
	).toBeVisible();
});

test("a toast does not obscure subsequent keyboard targets on a narrow screen", async ({
	page,
}) => {
	await page.setViewportSize({ width: 320, height: 780 });
	await page.goto("/patterns/feedback");
	await page.getByRole("button", { name: "Show confirmation toast" }).click();
	for (let index = 0; index < 4; index++) {
		await page.keyboard.press("Tab");
		const target = await page.evaluate(() => {
			const active = document.activeElement;
			if (!(active instanceof HTMLElement))
				throw new Error("No focused target");
			const rect = active.getBoundingClientRect();
			const covering = document.elementFromPoint(
				rect.x + rect.width / 2,
				rect.y + rect.height / 2,
			);
			return {
				name: active.getAttribute("aria-label") ?? active.textContent,
				exposed: covering === active || active.contains(covering),
			};
		});
		expect(target.exposed, String(target.name)).toBe(true);
	}
});

test("table query changes preserve focus rather than acting like a new page", async ({
	page,
}) => {
	await page.goto("/patterns/tables");
	const search = page.getByRole("searchbox", {
		name: "Search projects",
		exact: true,
	});
	await search.fill("Atlas");
	await expect(search).toBeFocused();
	await expect(page.locator(".projects-data-row")).toHaveCount(1);
});
