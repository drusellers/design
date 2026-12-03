import { expect, test } from "@playwright/test";

test("information hierarchy explains the cues without changing content or semantics", async ({
	page,
}) => {
	const errors: string[] = [];
	page.on("pageerror", (error) => errors.push(error.message));
	await page.goto("/");
	await page
		.getByRole("navigation", { name: "Structure & usability" })
		.getByRole("link", { name: "Information hierarchy" })
		.click();
	await expect(page.locator("h1")).toHaveText(
		"Show people what matters, and how it relates.",
	);
	const copies = await page.locator(".review-copy").allTextContents();
	expect(copies).toHaveLength(2);
	expect(copies[0].replace(/\s+/g, " ").trim()).toBe(
		copies[1].replace(/\s+/g, " ").trim(),
	);
	const beforeHeadings = await page
		.locator(".review-brief")
		.last()
		.locator("h4, h5")
		.allTextContents();
	await expect(page.locator(".review-title").first()).toHaveCSS(
		"font-size",
		"16px",
	);
	await expect(page.locator(".review-title").last()).toHaveCSS(
		"font-size",
		"30px",
	);
	const control = page.getByRole("combobox", {
		name: "Cue to explore in the right-hand specimen",
	});
	await control.selectOption("type");
	await expect(page.locator(".review-title").last()).toHaveCSS(
		"font-size",
		"16px",
	);
	expect(
		await page
			.locator(".review-brief")
			.last()
			.locator("h4, h5")
			.allTextContents(),
	).toEqual(beforeHeadings);
	await control.selectOption("spacing");
	await expect(page.locator(".review-title").last()).toHaveCSS(
		"font-size",
		"30px",
	);
	await expect(page.locator(".review-copy").last()).toHaveCSS("row-gap", "8px");
	await control.selectOption("all");
	await expect(page.locator(".review-copy").last()).toHaveCSS(
		"row-gap",
		"48px",
	);
	const ids = await page
		.locator(".review-brief [id]")
		.evaluateAll((elements) => elements.map((element) => element.id));
	expect(new Set(ids).size).toBe(ids.length);
	expect(errors).toEqual([]);
});

test("card-overuse toggle removes decoration without pretending that hierarchy is fixed", async ({
	page,
}) => {
	await page.goto("/patterns/card-overuse");
	await expect(page.locator("h1")).toHaveText(
		"A card isn't a substitute for hierarchy.",
	);
	const copies = await page.locator(".review-copy").allTextContents();
	expect(copies[0].replace(/\s+/g, " ").trim()).toBe(
		copies[1].replace(/\s+/g, " ").trim(),
	);
	const left = page.locator('.review-brief[data-treatment="boxed"]');
	const right = page.locator('.review-brief[data-treatment="hierarchy"]');
	const header = left.locator(".review-header");
	const padding = await header.evaluate(
		(element) => getComputedStyle(element).padding,
	);
	await expect(header).not.toHaveCSS("box-shadow", "none");
	const toggle = page.getByRole("button", {
		name: "Hide unnecessary box outlines",
		exact: true,
	});
	await toggle.click();
	await expect(toggle).toHaveAttribute("aria-pressed", "true");
	for (const box of await left.locator(".review-box").all()) {
		await expect(box).toHaveCSS("box-shadow", "none");
		await expect(box).toHaveCSS("border-top-color", "rgba(0, 0, 0, 0)");
	}
	await expect(header).toHaveCSS("padding", padding);
	await expect(left.locator(".review-title")).toHaveCSS("font-size", "16px");
	await expect(right.locator(".review-title")).toHaveCSS("font-size", "30px");
	await expect(page.getByRole("status")).toContainText(
		"Removing boxes alone doesn't establish hierarchy",
	);
	await toggle.click();
	await expect(toggle).toHaveAttribute("aria-pressed", "false");
	await expect(header).not.toHaveCSS("box-shadow", "none");
});

test("foundation and anti-pattern cross-link and purposeful cards have real destinations", async ({
	page,
}) => {
	await page.goto("/tokens/hierarchy");
	await page
		.getByRole("link", {
			name: "See the anti-pattern: a card around everything →",
		})
		.click();
	await expect(page).toHaveURL(/\/patterns\/card-overuse$/);
	const cards = page.locator(".purposeful-cards");
	await expect(cards.getByRole("link")).toHaveCount(2);
	await expect(cards.locator("a a, a button")).toHaveCount(0);
	await page
		.locator('.review-brief[data-treatment="hierarchy"]')
		.getByRole("link", { name: "Review workspace settings" })
		.focus();
	await page.keyboard.press("Enter");
	await expect(page.locator("h1")).toHaveText("A form is a conversation.");
	await page.goto("/patterns/card-overuse");
	await page
		.getByRole("link", { name: "Return to information hierarchy →" })
		.click();
	await expect(page).toHaveURL(/\/tokens\/hierarchy$/);
});

test("hierarchy stays readable and reflows with theme, density, and narrow screens", async ({
	page,
}) => {
	for (const path of ["/tokens/hierarchy", "/patterns/card-overuse"]) {
		await page.goto(path);
		const specimen = page.locator('.review-brief[data-treatment="hierarchy"]');
		await page
			.getByRole("combobox", { name: "Density", exact: true })
			.selectOption("comfortable");
		await expect(specimen.locator(".review-header")).toHaveCSS(
			"row-gap",
			"8px",
		);
		await expect(specimen.locator(".review-group").first()).toHaveCSS(
			"row-gap",
			"8px",
		);
		await expect(specimen.locator(".review-task").first()).toHaveCSS(
			"row-gap",
			"4px",
		);
		await expect(specimen.locator(".review-context-item").first()).toHaveCSS(
			"row-gap",
			"4px",
		);
		await page
			.getByRole("combobox", { name: "Theme", exact: true })
			.selectOption("dark");
		await page
			.getByRole("combobox", { name: "Density", exact: true })
			.selectOption("compact");
		await expect(
			page.locator('.review-brief[data-treatment="hierarchy"] .review-copy'),
		).toHaveCSS("row-gap", "32px");
		await expect(specimen.locator(".review-header")).toHaveCSS(
			"row-gap",
			"4px",
		);
		await expect(specimen.locator(".review-group").first()).toHaveCSS(
			"row-gap",
			"4px",
		);
		await expect(specimen.locator(".review-task").first()).toHaveCSS(
			"row-gap",
			"2px",
		);
		await page.setViewportSize({ width: 320, height: 780 });
		expect(
			await page.evaluate(
				() => document.documentElement.scrollWidth <= innerWidth,
			),
		).toBe(true);
		await page.setViewportSize({ width: 1440, height: 1100 });
	}
});
