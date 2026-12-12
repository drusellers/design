import { expect, test } from "@playwright/test";

test("focused component pages keep specimens separate from philosophy", async ({
	page,
}) => {
	await page.goto("/controls");
	const navigation = page.getByRole("navigation", {
		name: "Components",
		exact: true,
	});
	for (const item of [
		{ label: "Selects", path: "/selects", specimen: ".control-card-select" },
		{
			label: "Collapsibles",
			path: "/collapsibles",
			specimen: ".control-collapsible",
		},
		{ label: "Info panels", path: "/info-panels", specimen: ".info-panel" },
	]) {
		await navigation
			.getByRole("link", { name: item.label, exact: true })
			.click();
		await expect(page).toHaveURL(item.path);
		await expect(page.locator(item.specimen).first()).toBeVisible();
		await expect(
			navigation.getByRole("link", { name: item.label, exact: true }),
		).toHaveAttribute("aria-current", "page");
		await expect(page.locator(".control-matrix")).toHaveCount(0);
	}
	await expect(page.locator(".info-panel")).toHaveCount(5);
	await page.goto("/controls");
	await expect(
		page.locator(".info-panel, .control-card-select, .control-collapsible"),
	).toHaveCount(0);
	await page
		.getByRole("link", { name: "Control principles →", exact: true })
		.click();
	await expect(page).toHaveURL("/tokens/controls");
	await expect(
		page
			.getByRole("navigation", { name: "Guidance" })
			.getByRole("link", { name: "Control principles" }),
	).toHaveAttribute("aria-current", "page");
	await expect(
		page.getByText(
			"Loading, disabled, and read-only are not interchangeable.",
			{ exact: true },
		),
	).toBeVisible();
});
