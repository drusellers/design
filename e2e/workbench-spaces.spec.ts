import { expect, test } from "@playwright/test";

test("spaces have separate navigation and share theme and density", async ({
	page,
}) => {
	await page.goto("/");
	const spaces = page.getByRole("navigation", { name: "Workbench spaces" });
	const philosophy = spaces.getByRole("link", {
		name: "Philosophy",
		exact: true,
	});
	const lab = spaces.getByRole("link", { name: "Component lab", exact: true });
	await expect(philosophy).toHaveAttribute("aria-current", /^(page|location)$/);
	await expect(
		page.getByRole("navigation", { name: "Components", exact: true }),
	).toHaveCount(0);
	await expect(
		page
			.getByRole("navigation", { name: "Guidance", exact: true })
			.getByRole("link", { name: "Card overuse" }),
	).toBeVisible();
	await page
		.getByRole("combobox", { name: "Theme", exact: true })
		.selectOption("dtools");
	await page
		.getByRole("combobox", { name: "Density", exact: true })
		.selectOption("compact");
	await lab.focus();
	await page.keyboard.press("Enter");
	await expect(page).toHaveURL("/controls");
	await expect(lab).toHaveAttribute("aria-current", /^(page|location)$/);
	await expect(philosophy).not.toHaveAttribute("aria-current");
	await expect(page.getByRole("main")).toBeFocused();
	await expect(
		page.getByRole("navigation", { name: "Foundations", exact: true }),
	).toHaveCount(0);
	await expect(
		page
			.getByRole("navigation", { name: "Patterns", exact: true })
			.getByRole("link"),
	).toHaveText(["Forms", "Data tables", "Feedback & status"]);
	await expect(page.locator(".workbench")).toHaveAttribute(
		"data-theme",
		"dtools",
	);
	await expect(page.locator(".workbench")).toHaveAttribute(
		"data-density",
		"compact",
	);
	await philosophy.click();
	await expect(page).toHaveURL("/");
	await expect(page.locator(".workbench")).toHaveAttribute(
		"data-density",
		"compact",
	);
	await page.goBack();
	await expect(lab).toHaveAttribute("aria-current", /^(page|location)$/);
	await page.goForward();
	await expect(philosophy).toHaveAttribute("aria-current", /^(page|location)$/);
	await page.setViewportSize({ width: 320, height: 780 });
	await lab.click();
	expect(
		await page.evaluate(
			() => document.documentElement.scrollWidth <= innerWidth,
		),
	).toBe(true);
});

test("direct destinations and cross-links select the right space without moving routes", async ({
	page,
}) => {
	for (const path of [
		"/navigation/activity",
		"/patterns/tables/atlas",
		"/patterns/feedback",
	]) {
		await page.goto(path);
		await expect(
			page
				.getByRole("navigation", { name: "Workbench spaces" })
				.getByRole("link", { name: "Component lab", exact: true }),
		).toHaveAttribute("aria-current", /^(page|location)$/);
	}
	await page.goto("/patterns/card-overuse");
	await expect(
		page
			.getByRole("navigation", { name: "Guidance" })
			.getByRole("link", { name: "Card overuse" }),
	).toHaveAttribute("aria-current", "page");
	await page.goto("/controls");
	await page
		.getByRole("article", { name: "Light mode controls" })
		.getByRole("link", { name: "Open typography guide" })
		.click();
	await expect(
		page
			.getByRole("navigation", { name: "Workbench spaces" })
			.getByRole("link", { name: "Philosophy", exact: true }),
	).toHaveAttribute("aria-current", /^(page|location)$/);
	await expect(page.getByRole("main")).toBeFocused();
});
