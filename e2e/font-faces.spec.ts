import { expect, test } from "@playwright/test";
import { fontStyleGroups } from "../src/content/fontStyles";

test("typography links to live, locally loaded font-style specimens", async ({
	page,
}) => {
	const errors: string[] = [];
	const failedFonts: string[] = [];
	page.on("pageerror", (error) => errors.push(error.message));
	page.on("requestfailed", (request) => {
		if (request.resourceType() === "font") failedFonts.push(request.url());
	});
	await page.goto("/tokens/typography");
	const originalUiFont = await page
		.locator(".wordmark")
		.evaluate((element) => getComputedStyle(element).fontFamily);
	await expect(
		page
			.getByRole("navigation", { name: "Typography", exact: true })
			.getByRole("link", { name: "Type system" }),
	).toHaveAttribute("aria-current", "page");
	await page.getByRole("link", { name: "Font faces", exact: true }).click();
	await expect(page).toHaveURL(/\/tokens\/typography\/faces$/);
	await expect(page.locator("h1")).toHaveText(
		"Different shapes. Different voices.",
	);
	await expect(page.locator(".font-face-card")).toHaveCount(10);
	const comparison = page.getByRole("table", { name: "Font face comparison" });
	await expect(comparison.getByRole("row")).toHaveCount(11);
	await expect(comparison.getByRole("rowheader").first()).toContainText(
		"Inter",
	);
	await page.evaluate(() => document.fonts.ready);
	const loaded = await page.evaluate(() =>
		Array.from(document.fonts)
			.filter((font) => font.status === "loaded")
			.map((font) => font.family.replaceAll('"', "")),
	);
	for (const face of fontStyleGroups.flatMap((group) => group.faces)) {
		expect(loaded).toContain(face.name);
	}
	await page
		.getByLabel("Compare the same words")
		.fill("A shared point of view.");
	for (const specimen of await page
		.locator(".font-face-sentence, .font-comparison-sample")
		.all()) {
		await expect(specimen).toHaveText("A shared point of view.");
	}
	await page.getByLabel("Compare the same words").fill("");
	await expect(comparison.getByRole("cell").first()).toHaveText(
		"The shape of a thought.",
	);
	await expect(page.locator(".wordmark")).toHaveCSS(
		"font-family",
		originalUiFont,
	);
	await page
		.getByRole("combobox", { name: "Theme", exact: true })
		.selectOption("dark");
	await page.setViewportSize({ width: 320, height: 780 });
	expect(
		await page.evaluate(
			() => document.documentElement.scrollWidth <= innerWidth,
		),
	).toBe(true);
	await page.getByRole("link", { name: "Type system", exact: true }).click();
	await expect(page.locator("h1")).toHaveText("Give every kind of text a job.");
	expect(errors).toEqual([]);
	expect(failedFonts).toEqual([]);
});

test("font reference loads on a direct visit", async ({ page }) => {
	const response = await page.goto("/tokens/typography/faces");
	expect(response?.status()).toBe(200);
	await expect(page.locator(".font-face-card")).toHaveCount(10);
	await expect(page.getByLabel("Compare the same words")).toBeEnabled();
});
