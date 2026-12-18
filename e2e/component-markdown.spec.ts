import { expect, test } from "@playwright/test";

test("component footers and head alternates expose working Markdown URLs", async ({
	page,
	request,
}) => {
	for (const path of [
		"/controls",
		"/selects",
		"/collapsibles",
		"/info-panels",
		"/action-bars",
		"/selection",
		"/context-menus",
		"/pagination",
		"/navigation",
		"/patterns/forms",
		"/patterns/tables",
		"/patterns/feedback",
	]) {
		await page.goto(path);
		const href = `${path}?format=markdown`;
		await expect(
			page
				.locator("main footer")
				.getByRole("link", { name: "Markdown for agents →" }),
		).toHaveAttribute("href", href);
		await expect(
			page.locator('head link[rel="alternate"][type="text/markdown"]'),
		).toHaveAttribute("href", href);
		const response = await request.get(href);
		expect(response.status()).toBe(200);
		expect(response.headers()["content-type"]).toContain("text/markdown");
		expect(await response.text()).toContain("# ");
	}
	await page.goto("/controls");
	await page
		.getByRole("navigation", { name: "Components", exact: true })
		.getByRole("link", { name: "Info panels", exact: true })
		.click();
	await expect(
		page.locator('head link[rel="alternate"][type="text/markdown"]'),
	).toHaveAttribute("href", "/info-panels?format=markdown");
	await page.locator("main footer").getByRole("link").click();
	await expect(page).toHaveURL("/info-panels?format=markdown");
	await expect(page.locator("body")).toContainText("Source:");
});
