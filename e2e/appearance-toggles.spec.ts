import { expect, test } from "@playwright/test";

test("header shortcuts synchronize selectors, persist theme, and preserve Solarized", async ({
	page,
}) => {
	await page.goto("/controls");
	const header = page.getByRole("banner");
	const theme = header.getByRole("combobox", { name: "Theme", exact: true });
	await expect(
		header.getByRole("combobox", { name: "Density", exact: true }),
	).toHaveCount(0);
	const dark = header.getByRole("button", { name: "Dark mode", exact: true });
	const compact = header.getByRole("button", {
		name: "Compact density",
		exact: true,
	});
	await expect(dark).toBeEnabled();
	await theme.selectOption("solarized-light");
	await dark.focus();
	await page.keyboard.press("Space");
	await expect(dark).toHaveAttribute("aria-pressed", "true");
	await expect(theme).toHaveValue("solarized-dark");
	await compact.click();
	await expect(page.locator(".workbench")).toHaveAttribute(
		"data-density",
		"compact",
	);
	await expect(compact).toHaveAttribute("aria-pressed", "true");
	await compact.focus();
	await page.keyboard.press("Space");
	await expect(page.locator(".workbench")).toHaveAttribute(
		"data-density",
		"comfortable",
	);
	await expect(compact).toHaveAttribute("aria-pressed", "false");
	await page.reload();
	await expect(theme).toHaveValue("solarized-dark");
	await dark.click();
	await expect(theme).toHaveValue("solarized-light");
	await theme.selectOption("dtools");
	await dark.click();
	await expect(theme).toHaveValue("light");
});

test("lab controls are local, keyboard operated, and include disabled states", async ({
	page,
}) => {
	await page.goto("/controls");
	const demo = page.getByRole("region", { name: "Icon toggle buttons." });
	const dark = demo.getByRole("button", { name: "Dark mode", exact: true });
	await expect(dark.first()).toBeEnabled();
	await dark.first().focus();
	await page.keyboard.press("Enter");
	await expect(dark.first()).toHaveAttribute("aria-pressed", "true");
	await expect(dark.last()).toBeDisabled();
	await expect(demo.getByText("Preview: dark / comfortable")).toBeVisible();
	await expect(
		page
			.getByRole("banner")
			.getByRole("button", { name: "Dark mode", exact: true }),
	).toHaveAttribute("aria-pressed", "false");
});
