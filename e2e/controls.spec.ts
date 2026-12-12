import { expect, test } from "@playwright/test";
import { setDensity } from "./helpers/appearance";

test("controls retain native semantics and show inert state specimens", async ({
	page,
}) => {
	const errors: string[] = [];
	page.on("pageerror", (error) => errors.push(error.message));
	await page.goto("/");
	await page
		.getByRole("navigation", { name: "Workbench spaces" })
		.getByRole("link", { name: "Component lab", exact: true })
		.click();
	await page
		.getByRole("navigation", { name: "Components" })
		.getByRole("link", { name: "Buttons & fields", exact: true })
		.click();
	await expect(page.locator("h1")).toHaveText("Buttons & fields");
	const table = page.getByRole("table", { name: "Control state comparison" });
	await expect(table.getByRole("row")).toHaveCount(6);
	await expect(table.getByRole("button")).toHaveCount(0);
	await expect(table.locator('[data-preview-state="focus"]')).toHaveCount(4);
	await expect(table.locator(".control-unavailable")).not.toHaveAttribute(
		"href",
	);
	const light = page.getByRole("article", { name: "light mode controls" });
	await expect(
		light.getByRole("link", { name: "Open typography guide" }),
	).toHaveAttribute("href", "/tokens/typography");
	await expect(
		light.getByRole("link", { name: "Open typography guide" }),
	).not.toHaveAttribute("role", "button");
	await light.getByRole("link", { name: "Open typography guide" }).focus();
	await page.keyboard.press("Enter");
	await expect(page).toHaveURL(/\/tokens\/typography\/?$/);
	expect(errors).toEqual([]);
});

test("text inputs expose validation, readonly, disabled, loading, and local save states", async ({
	page,
}) => {
	await page.goto("/controls");
	const light = page.getByRole("article", { name: "light mode controls" });
	const input = light.getByLabel("Project name", { exact: true });
	await input.fill("");
	await light.getByRole("button", { name: "Save draft", exact: true }).click();
	await expect(light.getByRole("alert")).toHaveText(
		"Error: Enter a project name.",
	);
	await expect(input).toHaveAttribute("aria-invalid", "true");
	await expect(input).toHaveAttribute(
		"aria-describedby",
		"project-name-light-hint project-name-light-error",
	);
	await expect(input).toBeFocused();
	await input.fill("A working vocabulary");
	await expect(light.getByRole("alert")).toHaveCount(0);
	await expect(input).toHaveAttribute("aria-invalid", "false");
	await input.press("Enter");
	const saving = light.getByRole("button", { name: "Saving…", exact: true });
	await expect(saving).toHaveAttribute("aria-busy", "true");
	await expect(saving).toBeDisabled();
	await expect(input).toBeDisabled();
	await expect(light.getByRole("status")).toHaveText(
		"Saved “A working vocabulary” locally for this demo.",
	);
	await expect(input).toBeEditable();
	await expect(
		light.getByLabel("Reference (read-only)", { exact: true }),
	).toBeEnabled();
	await expect(
		light.getByLabel("Reference (read-only)", { exact: true }),
	).not.toBeEditable();
	await expect(
		light.getByLabel("Unavailable field (disabled)", { exact: true }),
	).toBeDisabled();
	await expect(
		light.getByRole("button", { name: "Unavailable action" }),
	).toBeDisabled();
	await light.getByRole("button", { name: "Reset example" }).click();
	await expect(input).toHaveValue("Project notes");
	await expect(light.getByRole("status")).toContainText("Nothing saved yet");
	await expect(page).toHaveURL(/\/controls$/);
});

test("actual hover, press, and keyboard focus match the state vocabulary", async ({
	page,
}) => {
	await page.goto("/controls");
	const light = page.getByRole("article", { name: "light mode controls" });
	const button = light.getByRole("button", { name: "Save draft", exact: true });
	await expect(button).toBeEnabled();
	await page
		.getByRole("combobox", { name: "Theme", exact: true })
		.selectOption("light");
	const previewHover = await page
		.locator('.control-matrix button[data-preview-state="hover"]')
		.evaluate((element) => getComputedStyle(element).backgroundColor);
	const previewPressed = await page
		.locator('.control-matrix button[data-preview-state="pressed"]')
		.evaluate((element) => getComputedStyle(element).backgroundColor);
	await button.hover();
	await expect(button).toHaveCSS("background-color", previewHover);
	await page.mouse.down();
	await expect(button).toHaveCSS("background-color", previewPressed);
	await page.mouse.move(1, 1);
	await page.mouse.up();
	await light.getByLabel("Project name", { exact: true }).focus();
	await page.keyboard.press("Tab");
	await expect(button).toBeFocused();
	await expect(button).toHaveCSS("outline-style", "solid");
	await expect(button).toHaveCSS("outline-width", "2px");
	await page.keyboard.press("Space");
	await expect(light.getByRole("status")).toContainText(
		"Saved “Project notes”",
	);
});

test("live comparison follows the theme family without losing edits, inherits density, and fits mobile", async ({
	page,
}) => {
	await page.goto("/controls");
	const playground = page.getByRole("article", { name: "light mode controls" });
	const input = playground.getByLabel("Project name", { exact: true });
	await input.fill("Keep this draft");
	const theme = page.getByRole("combobox", { name: "Theme", exact: true });
	await theme.selectOption("light");
	const lightBackground = await input.evaluate(
		(element) => getComputedStyle(element).backgroundColor,
	);
	await theme.selectOption("dark");
	await expect(input).toHaveCSS("background-color", lightBackground);
	const dark = page.getByRole("article", { name: "dark mode controls" });
	await dark.getByLabel("Project name", { exact: true }).fill("Dark draft");
	for (const [choice, lightTheme, darkTheme] of [
		["light", "light", "dark"],
		["dark", "light", "dark"],
		["solarized-light", "solarized-light", "solarized-dark"],
		["solarized-dark", "solarized-light", "solarized-dark"],
		["dtools", "light", "dtools"],
	]) {
		await theme.selectOption(choice);
		await expect(playground).toHaveAttribute("data-theme", lightTheme);
		await expect(dark).toHaveAttribute("data-theme", darkTheme);
		await expect(playground).toHaveCSS("color-scheme", "light");
		await expect(dark).toHaveCSS("color-scheme", "dark");
		await expect(input).toHaveValue("Keep this draft");
		await expect(dark.getByLabel("Project name", { exact: true })).toHaveValue(
			"Dark draft",
		);
		const darkBackground = await dark
			.getByLabel("Project name", { exact: true })
			.evaluate((element) => getComputedStyle(element).backgroundColor);
		await expect(input).not.toHaveCSS("background-color", darkBackground);
	}
	await setDensity(page, "compact");
	await expect(page.locator("#project-name-light")).toHaveCSS(
		"min-height",
		"40px",
	);
	await page.setViewportSize({ width: 320, height: 780 });
	expect(
		await page.evaluate(
			() => document.documentElement.scrollWidth <= innerWidth,
		),
	).toBe(true);
	const matrix = page.getByRole("region", {
		name: "Scrollable control state comparison",
	});
	expect(
		await matrix.evaluate(
			(element) => element.scrollWidth > element.clientWidth,
		),
	).toBe(true);
});
