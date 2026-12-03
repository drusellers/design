import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("action bars preserve native keyboard behavior and save/cancel baselines", async ({
	page,
}) => {
	await page.goto("/action-bars");
	const name = page.getByRole("textbox", { name: "Project name" });
	const actions = page.getByRole("group", { name: "Project name actions" });
	const save = actions.getByRole("button", { name: "Save changes" });
	const cancel = actions.getByRole("button", { name: "Cancel" });
	await expect(
		page.getByRole("button", { name: "Pin brief", exact: true }),
	).toBeEnabled();
	await expect(save).toBeDisabled();
	await name.fill("Updated notes");
	await name.press("Tab");
	await expect(save).toBeFocused();
	await page.keyboard.press("Tab");
	await expect(cancel).toBeFocused();
	await page.keyboard.press("Space");
	await expect(name).toHaveValue("Field notes");
	await name.fill("Saved notes");
	await save.click();
	await expect(page.getByRole("status")).toHaveText(
		"Project name saved locally.",
	);
	await name.fill("Unsaved");
	await cancel.click();
	await expect(name).toHaveValue("Saved notes");
	await page.getByRole("button", { name: "Pin brief", exact: true }).click();
	await expect(
		page.getByRole("button", { name: "Pin brief", exact: true }),
	).toHaveAttribute("aria-pressed", "true");
	await page.getByRole("button", { name: "Unpin brief", exact: true }).click();
	await expect(
		page.getByRole("button", { name: "Export brief" }),
	).toBeDisabled();
});

test("action bars reflow and pass axe across themes and densities", async ({
	page,
}) => {
	await page.setViewportSize({ width: 320, height: 800 });
	await page.goto("/action-bars");
	await expect(
		page.getByRole("combobox", { name: "Theme", exact: true }),
	).toBeEnabled();
	for (const theme of [
		"light",
		"dark",
		"solarized-light",
		"solarized-dark",
		"dtools",
	]) {
		await page
			.getByRole("combobox", { name: "Theme", exact: true })
			.selectOption(theme);
		for (const density of ["comfortable", "compact"]) {
			await page
				.getByRole("combobox", { name: "Density", exact: true })
				.selectOption(density);
			const spacing = await page
				.locator(".action-bar-example-form")
				.evaluate((form) => {
					const input = form.querySelector("input");
					const actions = form.querySelector(".action-bar");
					if (!input || !actions) throw new Error("Missing form controls");
					return {
						actual:
							actions.getBoundingClientRect().top -
							input.getBoundingClientRect().bottom,
						expected: Number.parseFloat(getComputedStyle(form).rowGap),
					};
				});
			expect(spacing.expected).toBeGreaterThan(0);
			expect(spacing.actual).toBeCloseTo(spacing.expected, 0);
			for (const button of await page.locator(".action-bar button").all()) {
				const bounds = await button.boundingBox();
				expect(bounds).not.toBeNull();
				if (bounds) {
					expect(bounds.x).toBeGreaterThanOrEqual(0);
					expect(bounds.x + bounds.width).toBeLessThanOrEqual(320);
				}
			}
			expect(
				await page.evaluate(() => document.documentElement.scrollWidth),
			).toBeLessThanOrEqual(320);
			expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
		}
	}
});
