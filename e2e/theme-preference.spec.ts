import { expect, test } from "@playwright/test";

test("system is the default, follows OS changes, and resumes after a saved override", async ({
	page,
	context,
}) => {
	const errors: string[] = [];
	page.on("pageerror", (error) => errors.push(error.message));
	page.on("console", (message) => {
		if (message.type() === "error") errors.push(message.text());
	});
	await page.emulateMedia({ colorScheme: "dark" });
	await page.goto("/tokens/surfaces");
	const select = page.getByRole("combobox", { name: "Theme", exact: true });
	const workbench = page.locator(".workbench");
	await expect(select).toHaveValue("system");
	await expect(workbench).toHaveAttribute("data-theme", "dark");
	await page.emulateMedia({ colorScheme: "light" });
	await expect(workbench).toHaveAttribute("data-theme", "light");
	await page.emulateMedia({ colorScheme: "dark" });
	await select.selectOption("light");
	await expect(workbench).toHaveAttribute("data-theme", "light");
	await page.reload();
	await expect(select).toHaveValue("light");
	await expect(workbench).toHaveAttribute("data-theme", "light");
	await expect(workbench).toHaveCSS("color-scheme", "light");
	// A new tab represents another visit in the same browser.
	const other = await context.newPage();
	await other.goto("/");
	await expect(
		other.getByRole("combobox", { name: "Theme", exact: true }),
	).toHaveValue("light");
	await select.selectOption("system");
	await expect(workbench).toHaveAttribute("data-theme", "dark");
	await expect(
		other.getByRole("combobox", { name: "Theme", exact: true }),
	).toHaveValue("system");
	await page.reload();
	await expect(select).toHaveValue("system");
	await expect(workbench).toHaveAttribute("data-theme", "dark");
	await expect(
		page.locator('.surface-theme[data-theme="light"]').first(),
	).toHaveCSS("color-scheme", "light");
	await select.selectOption("solarized-dark");
	await page.emulateMedia({ colorScheme: "light" });
	await expect(workbench).toHaveAttribute("data-theme", "solarized-dark");
	await page.reload();
	await expect(select).toHaveValue("solarized-dark");
	expect(errors).toEqual([]);
});

test("invalid stored preferences fall back to the system", async ({ page }) => {
	await page.addInitScript(() =>
		localStorage.setItem("design.theme", "invalid"),
	);
	await page.emulateMedia({ colorScheme: "dark" });
	await page.goto("/");
	await expect(
		page.getByRole("combobox", { name: "Theme", exact: true }),
	).toHaveValue("system");
	await expect(page.locator(".workbench")).toHaveAttribute(
		"data-theme",
		"dark",
	);
});

test("blocked storage does not prevent following the system or choosing a theme", async ({
	page,
}) => {
	await page.addInitScript(() => {
		Object.defineProperty(window, "localStorage", {
			get() {
				throw new DOMException("Storage blocked", "SecurityError");
			},
		});
	});
	await page.emulateMedia({ colorScheme: "dark" });
	await page.goto("/");
	await expect(page.locator(".workbench")).toHaveAttribute(
		"data-theme",
		"dark",
	);
	await page
		.getByRole("combobox", { name: "Theme", exact: true })
		.selectOption("light");
	await expect(page.locator(".workbench")).toHaveAttribute(
		"data-theme",
		"light",
	);
});

test("head bootstrap applies the preference without waiting for hydration", async ({
	page,
}) => {
	await page.addInitScript(() => localStorage.setItem("design.theme", "dark"));
	await page.route(/\.(js|tsx|ts)(\?.*)?$/, (route) => route.abort());
	await page.goto("/");
	await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
	await expect(page.locator(".workbench")).toHaveCSS("color-scheme", "dark");
});
