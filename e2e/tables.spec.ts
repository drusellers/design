import { expect, test } from "@playwright/test";

test("projects filter by identity and status, and totals describe visible rows", async ({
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
		.getByRole("navigation", { name: "Patterns" })
		.getByRole("link", { name: "Data tables" })
		.click();
	const table = page.getByRole("table", { name: "Projects", exact: true });
	await expect(table.locator("tbody .projects-data-row")).toHaveCount(8);
	await expect(table.locator("tbody .projects-data-row").first()).toContainText(
		"Beacon release",
	);
	await expect(table.locator("tfoot")).toContainText("227");
	await expect(table.locator("tfoot")).toContainText("$61,034.75");
	await page.getByRole("searchbox", { name: "Search projects" }).fill("avery");
	await expect(table.locator("tbody .projects-data-row")).toHaveCount(2);
	await expect(table.locator("tfoot")).toContainText("$8,034.50");
	await page
		.getByRole("combobox", { name: "Project status", exact: true })
		.selectOption("Complete");
	await expect(table.locator("tbody .projects-data-row")).toHaveCount(1);
	await expect(table.locator("tbody")).toContainText("Delta documentation");
	await page.reload();
	await expect(
		page.getByRole("searchbox", { name: "Search projects" }),
	).toHaveValue("avery");
	await expect(table.locator("tbody .projects-data-row")).toHaveCount(1);
	await page
		.getByRole("button", { name: "Clear filters", exact: true })
		.click();
	await expect(table.locator("tbody .projects-data-row")).toHaveCount(8);
	expect(errors).toEqual([]);
});

test("sort headers expose direction and numeric data is sorted and aligned numerically", async ({
	page,
}) => {
	await page.goto("/patterns/tables");
	const table = page.getByRole("table", { name: "Projects", exact: true });
	await page
		.getByRole("button", { name: "Tasks, sort ascending", exact: true })
		.click();
	await expect(table.locator("thead th").nth(4)).toHaveAttribute(
		"aria-sort",
		"ascending",
	);
	await expect(table.locator("tbody .projects-data-row").first()).toContainText(
		"Field notes archive",
	);
	await expect(table.locator("tbody .projects-data-row").last()).toContainText(
		"Beacon release",
	);
	await expect(
		table.locator("tbody .projects-data-row").first().locator("td").nth(3),
	).toHaveCSS("text-align", "end");
	await expect(
		table.locator("tbody .projects-data-row").first().locator("td").nth(3),
	).toHaveCSS("font-variant-numeric", "tabular-nums");
	await page
		.getByRole("button", { name: "Tasks, sort descending", exact: true })
		.click();
	await expect(table.locator("tbody .projects-data-row").first()).toContainText(
		"Beacon release",
	);
	await page
		.getByRole("button", { name: "Budget (USD), sort ascending", exact: true })
		.click();
	await expect(table.locator("tbody .projects-data-row").first()).toContainText(
		"$0.00",
	);
	await expect(table.locator("tbody .projects-data-row").last()).toContainText(
		"Not set",
	);
	await page
		.getByRole("button", { name: "Budget (USD), sort descending", exact: true })
		.click();
	await expect(table.locator("tbody .projects-data-row").last()).toContainText(
		"Ember prototype",
	);
	await expect(table.locator("thead [aria-sort]")).toHaveCount(1);
});

test("empty, no-results, loading, and error states stay distinct and retry preserves filters", async ({
	page,
}) => {
	await page.goto("/patterns/tables");
	const mode = page.getByRole("combobox", {
		name: "Table demo state",
		exact: true,
	});
	const table = page.getByRole("table", { name: "Projects", exact: true });
	await page.getByRole("searchbox", { name: "Search projects" }).fill("avery");
	await page
		.getByRole("button", { name: "Tasks, sort ascending", exact: true })
		.click();
	await mode.selectOption("error");
	await expect(page.getByRole("alert")).toContainText("Couldn't load projects");
	await page.getByRole("button", { name: "Retry loading" }).click();
	await expect(
		page.getByRole("region", { name: "Scrollable projects table" }),
	).toHaveAttribute("aria-busy", "true");
	await expect(
		page.getByRole("searchbox", { name: "Search projects" }),
	).toBeDisabled();
	await expect(table.locator("tbody .projects-data-row")).toHaveCount(2);
	await expect(table.locator("thead th").nth(4)).toHaveAttribute(
		"aria-sort",
		"ascending",
	);
	await expect(
		page.getByRole("searchbox", { name: "Search projects" }),
	).toHaveValue("avery");
	await mode.selectOption("loading");
	await expect(
		page.getByRole("heading", { name: "Loading projects…" }),
	).toBeVisible();
	await expect(
		page.getByRole("heading", { name: "No projects yet." }),
	).toHaveCount(0);
	await mode.selectOption("empty");
	await expect(
		page.getByRole("heading", { name: "No projects yet." }),
	).toBeVisible();
	await page.getByRole("button", { name: "Load example projects" }).click();
	await expect(table.locator("tbody .projects-data-row")).toHaveCount(2);
	await page
		.getByRole("searchbox", { name: "Search projects" })
		.fill("does-not-match");
	await expect(
		page.getByRole("heading", { name: "No matching projects." }),
	).toBeVisible();
	await page
		.locator(".projects-state")
		.getByRole("button", { name: "Clear filters" })
		.click();
	await expect(table.locator("tbody .projects-data-row")).toHaveCount(8);
});

test("project links navigate to useful details and preserve table context on return", async ({
	page,
}) => {
	await page.goto("/patterns/tables");
	await page.getByRole("searchbox", { name: "Search projects" }).fill("avery");
	await page
		.getByRole("combobox", { name: "Project status", exact: true })
		.selectOption("Active");
	await page
		.getByRole("button", { name: "Budget (USD), sort ascending", exact: true })
		.click();
	await page.getByRole("link", { name: "Atlas research", exact: true }).click();
	await expect(page.locator("h1")).toHaveText("Atlas research");
	await expect(page.locator(".projects-detail")).toContainText("$1,284.50");
	await page
		.getByRole("link", { name: "Back to projects", exact: false })
		.click();
	await expect(
		page.getByRole("searchbox", { name: "Search projects" }),
	).toHaveValue("avery");
	await expect(
		page.getByRole("combobox", { name: "Project status", exact: true }),
	).toHaveValue("Active");
	await expect(page.locator(".projects-data-row")).toHaveCount(1);
	await expect(page.locator("thead th").last()).toHaveAttribute(
		"aria-sort",
		"ascending",
	);
	const response = await page.goto("/patterns/tables/unknown-project");
	expect(response?.status()).toBe(404);
	await expect(page.locator("h1")).toHaveText("Project not found.");
});

test("table density and theme preserve state, with a sticky identity column on narrow screens", async ({
	page,
}) => {
	await page.goto("/patterns/tables");
	const search = page.getByRole("searchbox", { name: "Search projects" });
	await search.fill("PRJ");
	const cell = page.locator(".projects-data-row").first().locator("td").first();
	await expect(cell).toHaveCSS("padding-top", "12px");
	await page
		.getByRole("combobox", { name: "Density", exact: true })
		.selectOption("compact");
	await expect(cell).toHaveCSS("padding-top", "8px");
	const background = await cell.evaluate(
		(element) => getComputedStyle(element).backgroundColor,
	);
	await page
		.getByRole("combobox", { name: "Theme", exact: true })
		.selectOption("dark");
	expect(
		await cell.evaluate((element) => getComputedStyle(element).backgroundColor),
	).not.toBe(background);
	await expect(search).toHaveValue("PRJ");
	await page.setViewportSize({ width: 320, height: 780 });
	expect(
		await page.evaluate(
			() => document.documentElement.scrollWidth <= innerWidth,
		),
	).toBe(true);
	const region = page.getByRole("region", {
		name: "Scrollable projects table",
	});
	const first = page.locator(".projects-data-row").first().locator("th");
	const before = await first.evaluate(
		(element) => element.getBoundingClientRect().left,
	);
	await region.evaluate((element) => {
		element.scrollLeft = 300;
	});
	const after = await first.evaluate(
		(element) => element.getBoundingClientRect().left,
	);
	expect(Math.abs(after - before)).toBeLessThanOrEqual(4);
	expect(
		await region.evaluate(
			(element) => element.scrollWidth > element.clientWidth,
		),
	).toBe(true);
	await page
		.getByRole("combobox", { name: "Table demo state", exact: true })
		.selectOption("error");
	expect(await region.evaluate((element) => element.scrollLeft)).toBe(0);
	await region.scrollIntoViewIfNeeded();
	await expect(
		page.getByRole("button", { name: "Retry loading" }),
	).toBeInViewport();
});
