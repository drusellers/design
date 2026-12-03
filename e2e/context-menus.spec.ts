import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("context menus support keyboard commands, disabled actions, and focus return", async ({
	page,
}) => {
	await page.goto("/context-menus");
	const trigger = page.getByRole("button", {
		name: "Actions for Project brief",
	});
	await expect(trigger).toBeEnabled();
	await trigger.focus();
	await page.keyboard.press("ArrowDown");
	const pin = page.getByRole("menuitem", { name: "Pin brief", exact: true });
	await expect(pin).toBeFocused();
	await page.keyboard.press("End");
	const duplicate = page.getByRole("menuitem", {
		name: "Duplicate brief (unavailable in this demo)",
	});
	await expect(duplicate).toBeFocused();
	await page.keyboard.press("Enter");
	await expect(duplicate).toBeVisible();
	await page.keyboard.press("Home");
	await page.keyboard.press("Enter");
	await expect(page.getByRole("status")).toHaveText("Project brief pinned.");
	await expect(trigger).toBeFocused();
	await page.keyboard.press("Shift+F10");
	await expect(pin).toHaveAttribute("aria-disabled", "true");
	await page.keyboard.press("Escape");
	await expect(trigger).toBeFocused();
	await expect(trigger).toHaveAttribute("aria-expanded", "false");
	await trigger.click();
	await page.keyboard.press("Tab");
	await expect(
		page.getByRole("link", { name: "Item example", exact: true }),
	).toBeFocused();
	await expect(trigger).toHaveAttribute("aria-expanded", "false");
});

test("right-click and overflow menus stay scoped, fit mobile, and pass axe in every theme", async ({
	page,
}) => {
	await page.setViewportSize({ width: 375, height: 720 });
	await page.goto("/context-menus");
	await expect(
		page.getByRole("button", { name: "Actions for Project brief" }),
	).toBeEnabled();
	await page
		.getByText("Project brief", { exact: true })
		.click({ button: "right" });
	await expect(
		page.getByRole("menu", { name: "Actions for Project brief" }),
	).toBeVisible();
	await page.keyboard.press("Escape");
	const trigger = page.getByRole("button", { name: "Actions for Field notes" });
	for (const theme of ["light", "dark", "solarized-light", "solarized-dark"]) {
		await page
			.getByRole("combobox", { name: "Theme", exact: true })
			.selectOption(theme);
		await trigger.click();
		const menu = page.getByRole("menu", { name: "Actions for Field notes" });
		await expect(menu).toBeVisible();
		const bounds = await menu.boundingBox();
		expect(bounds).not.toBeNull();
		if (bounds) {
			expect(bounds.x).toBeGreaterThanOrEqual(0);
			expect(bounds.x + bounds.width).toBeLessThanOrEqual(375);
		}
		const results = await new AxeBuilder({ page }).analyze();
		expect(results.violations).toEqual([]);
		await page.keyboard.press("Escape");
	}
	await trigger.click();
	await page
		.getByRole("menuitem", { name: "Follow project", exact: true })
		.click();
	await expect(page.getByRole("status")).toHaveText("Following Field notes.");
	await trigger.click();
	await page
		.getByRole("heading", {
			name: "At the end of navigation: the project itself.",
		})
		.click();
	await expect(trigger).toHaveAttribute("aria-expanded", "false");
});
