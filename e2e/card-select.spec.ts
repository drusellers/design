import { expect, test } from "@playwright/test";

test("digest frequency uses a simple themed native picker", async ({
	page,
}) => {
	await page.goto("/selection");
	const select = page.getByRole("combobox", { name: "Digest frequency" });
	await expect(select).toBeEnabled();
	await expect(select).toHaveCSS("appearance", "base-select");
	await expect(select).toHaveValue("weekly");
	await select.click();
	await page.getByRole("option", { name: "Daily", exact: true }).click();
	await expect(select).toHaveValue("daily");
	await expect(select).toBeFocused();
	await select.click();
	await page.keyboard.press("Escape");
	await expect(select).toHaveValue("daily");
	await expect(select).toBeFocused();
});

test("workspace select opens rich options and retains native selection and submission", async ({
	page,
}) => {
	await page.goto("/selects");
	const select = page.getByRole("combobox", { name: "Workspace", exact: true });
	await expect(select).toHaveValue("studio");
	await expect(select).toHaveCSS("appearance", "base-select");
	await expect(select.locator(".select-option-card")).toHaveCount(3);
	await select.click();
	const option = page.getByRole("option", { name: /^Engineering —/ });
	await expect(option.locator(".select-option-title")).toBeVisible();
	await expect(option).toContainText("12 members · Team workspace");
	await option.click();
	await expect(select).toHaveValue("engineering");
	await expect(select).toBeFocused();
	await select.evaluate((element) => {
		const form = document.createElement("form");
		element.parentNode?.insertBefore(form, element);
		form.appendChild(element);
		if (new FormData(form).get("workspace") !== "engineering") {
			throw new Error("Expected the selected workspace in native FormData");
		}
	});
	await select.click();
	await page.keyboard.press("Escape");
	await expect(select).toBeFocused();
	await page.setViewportSize({ width: 320, height: 780 });
	await select.click();
	expect(
		await page.evaluate(
			() => document.documentElement.scrollWidth <= innerWidth,
		),
	).toBe(true);
});

test("workspace picker falls back to text options without customizable select support", async ({
	page,
}) => {
	await page.addInitScript(() => {
		const supports = CSS.supports.bind(CSS);
		CSS.supports = (property: string, value?: string) => {
			if (property === "appearance" && value === "base-select") return false;
			if (value === undefined) return supports(property);
			return supports(property, value);
		};
	});
	await page.goto("/selects");
	const select = page.getByRole("combobox", { name: "Workspace", exact: true });
	await expect(select.locator(".select-option-card")).toHaveCount(0);
	await expect(select.locator("option").nth(1)).toContainText("12 members");
	await select.selectOption("personal");
	await expect(select).toHaveValue("personal");
});
