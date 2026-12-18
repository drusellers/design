import { expect, test } from "@playwright/test";

test("pagination is discoverable and follows keyboard navigation and browser history", async ({
	page,
}) => {
	await page.goto("/controls");
	const sidebarLink = page
		.getByRole("navigation", { name: "Components", exact: true })
		.getByRole("link", { name: "Pagination", exact: true });
	await sidebarLink.click();

	const pagination = page.getByRole("navigation", { name: "Archive pages" });
	const summary = page.getByText("Showing 1 to 2 of 16 results", {
		exact: true,
	});
	await expect(summary).toBeVisible();
	const layout = await summary.evaluate((element) => {
		const row = element.closest(".pagination");
		const controls = row?.querySelector("nav");
		if (!row || !controls)
			throw new Error("Missing pagination row or controls");
		const textBox = element.getBoundingClientRect();
		const rowBox = row.getBoundingClientRect();
		const controlsBox = controls.getBoundingClientRect();
		return {
			leftInset: textBox.left - rowBox.left,
			rightInset: rowBox.right - controlsBox.right,
			centerOffset:
				(textBox.top + textBox.bottom - controlsBox.top - controlsBox.bottom) /
				2,
		};
	});
	expect(layout.leftInset).toBeCloseTo(0);
	expect(layout.rightInset).toBeCloseTo(0);
	expect(layout.centerOffset).toBeCloseTo(0, 0);
	const numberedPage = (number: number) =>
		pagination.getByRole("link", { name: `Page ${number}`, exact: true });
	const previous = pagination.getByRole("link", { name: "Previous page" });
	const next = pagination.getByRole("link", { name: "Next page" });
	await expect(previous).toHaveCount(0);
	await expect(
		pagination
			.locator('[aria-disabled="true"]')
			.filter({ hasText: "Previous page" })
			.locator("svg"),
	).toBeVisible();
	await expect(next.locator("svg")).toBeVisible();
	await expect(numberedPage(1)).toHaveAttribute("aria-current", "page");
	await expect(numberedPage(1)).toHaveCSS("border-top-style", "solid");
	await expect(numberedPage(1)).toHaveCSS("text-decoration-line", "none");
	await expect(numberedPage(2)).toHaveCSS("border-top-width", "0px");
	await expect(numberedPage(2)).toHaveCSS(
		"background-color",
		"rgba(0, 0, 0, 0)",
	);
	await numberedPage(2).hover();
	await expect(numberedPage(2)).not.toHaveCSS(
		"background-color",
		"rgba(0, 0, 0, 0)",
	);
	await expect(numberedPage(2)).toHaveCSS("text-decoration-line", "none");
	await expect(pagination.getByText("…")).toBeVisible();

	await next.focus();
	await page.keyboard.press("Enter");
	await expect(page).toHaveURL("/pagination?page=2");
	await expect(
		page.getByRole("heading", { name: "Archive entries: page 2 of 8" }),
	).toBeFocused();
	await expect(page.getByText("Showing 3 to 4 of 16 results")).toBeVisible();
	await expect(numberedPage(2)).toHaveAttribute("aria-current", "page");
	await expect(numberedPage(2)).toHaveCSS("border-top-style", "solid");
	await expect(numberedPage(1)).toHaveCSS("border-top-width", "0px");
	await expect(pagination.locator('[aria-current="page"]')).toHaveCount(1);
	await expect(sidebarLink).toHaveAttribute("aria-current", "page");

	await numberedPage(8).click();
	await expect(page).toHaveURL("/pagination?page=8");
	await expect(next).toHaveCount(0);
	await expect(
		pagination
			.locator('[aria-disabled="true"]')
			.filter({ hasText: "Next page" })
			.locator("svg"),
	).toBeVisible();
	await expect(previous.locator("svg")).toBeVisible();
	await expect(
		page.getByText("Follow-up questions", { exact: true }),
	).toBeVisible();
	await page.goBack();
	await expect(numberedPage(2)).toHaveAttribute("aria-current", "page");
	await page.goForward();
	await expect(numberedPage(8)).toHaveAttribute("aria-current", "page");
});

test("pagination supports direct links and wraps on narrow screens", async ({
	page,
}) => {
	await page.setViewportSize({ width: 320, height: 780 });
	await page.goto("/pagination?page=5");
	await expect(page.getByText("Showing 9 to 10 of 16 results")).toBeVisible();
	const navigation = page.getByRole("navigation", { name: "Archive pages" });
	await expect(
		navigation.getByRole("link", { name: "Page 5", exact: true }),
	).toHaveAttribute("aria-current", "page");
	expect(
		await page.evaluate(() => document.documentElement.scrollWidth),
	).toBeLessThanOrEqual(320);
	await page.goto("/pagination?page=999");
	await expect(
		page.getByRole("heading", { name: "Archive entries: page 1 of 8" }),
	).toBeVisible();
});
