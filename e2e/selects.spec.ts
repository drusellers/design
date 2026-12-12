import { expect, test } from "@playwright/test";
import { setDensity } from "./helpers/appearance";

test("selects use themed native pickers and keep native keyboard behavior", async ({
	page,
}) => {
	await page.goto("/patterns/forms");
	const select = page.getByRole("combobox", {
		name: "Simulated save result",
		exact: true,
	});
	await expect(select).toBeEnabled();
	await expect(select).toHaveCSS("appearance", "base-select");
	await expect(select).toHaveCSS("min-height", "44px");
	await expect(select).toHaveCSS("font-size", "16px");
	await expect(select).toHaveCSS("padding-left", "16px");
	await expect(select).toHaveCSS("padding-right", "16px");
	const wrapper = page.locator(".control-select-wrap").filter({ has: select });
	const icon = wrapper.locator("svg");
	await expect(icon).toBeHidden();
	await select.focus();
	// Native type-ahead works without automating a platform-owned popup.
	await page.keyboard.press("f");
	await expect(select).toHaveValue("failure");
	await expect(select).toHaveCSS("outline-width", "2px");
	await setDensity(page, "compact");
	await expect(select).toHaveCSS("min-height", "40px");
	await expect(select).toHaveCSS("padding-right", "12px");
	await page
		.getByRole("combobox", { name: "Theme", exact: true })
		.selectOption("dark");
	const foreground = await select.evaluate(
		(element) => getComputedStyle(element).color,
	);
	await expect(icon).toHaveCSS("color", foreground);
	await page.setViewportSize({ width: 320, height: 780 });
	expect(
		await page.evaluate(
			() => document.documentElement.scrollWidth <= innerWidth,
		),
	).toBe(true);
});

test("selects restore the native indicator in forced colors", async ({
	page,
}) => {
	await page.emulateMedia({ forcedColors: "active" });
	await page.goto("/patterns/forms");
	const select = page.getByRole("combobox", {
		name: "Simulated save result",
		exact: true,
	});
	await expect(select).toHaveCSS("appearance", "auto");
	await expect(
		page.locator(".control-select-wrap").filter({ has: select }).locator("svg"),
	).toBeHidden();
	await select.selectOption("failure");
	await expect(select).toHaveValue("failure");
});
