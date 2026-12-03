import { expect, test } from "@playwright/test";

test("wayfinding separates orientation, return context, and readiness", async ({
	page,
}) => {
	await page.goto("/");
	await page
		.getByRole("navigation", { name: "Structure & usability", exact: true })
		.getByRole("link", { name: "Navigation & wayfinding", exact: true })
		.click();
	await expect(page.locator("h1")).toHaveText(
		"Know where you are. Know what comes next.",
	);
	await expect(
		page
			.getByRole("table", { name: "Wayfinding and safe progression" })
			.getByRole("row"),
	).toHaveCount(5);
	await expect(
		page.getByRole("row", { name: /Where did I come from/ }),
	).toContainText("optional");
	await expect(
		page.getByRole("row", { name: /Is it safe to continue/ }),
	).toContainText("point of risk");
	await page
		.getByRole("link", {
			name: "Explore breadcrumbs, page tabs, panel tabs, and return links →",
			exact: true,
		})
		.click();
	await expect(
		page
			.getByRole("table", { name: "Navigation component responsibilities" })
			.getByRole("row"),
	).toHaveCount(6);
	await expect(page.getByRole("main")).toBeFocused();
});

test("page tabs are real destinations and current location agrees with breadcrumbs and title", async ({
	page,
}) => {
	await page.goto("/navigation");
	await expect(
		page.getByRole("combobox", { name: "Theme", exact: true }),
	).toBeEnabled();
	const sections = page.getByRole("navigation", {
		name: "Navigation sections",
		exact: true,
	});
	await expect(
		sections.getByRole("link", { name: "Overview", exact: true }),
	).toHaveAttribute("aria-current", "page");
	await expect(sections.getByRole("tablist")).toHaveCount(0);
	const activity = sections.getByRole("link", {
		name: "Activity",
		exact: true,
	});
	await expect(activity).toHaveAttribute("href", "/navigation/activity");
	await activity.focus();
	await page.keyboard.press("Enter");
	await expect(page).toHaveURL(/\/navigation\/activity$/);
	await expect(page).toHaveTitle("Activity — Navigation — Design");
	await expect(page.getByRole("main")).toBeFocused();
	await expect(sections.locator('[aria-current="page"]')).toHaveCount(1);
	await expect(activity).toHaveAttribute("aria-current", "page");
	const path = page.getByRole("navigation", {
		name: "Workbench path",
		exact: true,
	});
	await expect(path.locator('[aria-current="page"]')).toHaveText("Activity");
	await expect(
		path.getByRole("link", { name: "Navigation", exact: true }),
	).toHaveAttribute("href", "/navigation");
	await sections.getByRole("link", { name: "Settings", exact: true }).click();
	await expect(page).toHaveTitle("Settings — Navigation — Design");
	await expect(path.locator('[aria-current="page"]')).toHaveText("Settings");
	await page.goBack();
	await expect(page).toHaveURL(/\/navigation\/activity$/);
	await expect(activity).toHaveAttribute("aria-current", "page");
	await page.goto("/navigation/settings");
	await expect(
		path.getByRole("link", { name: "Navigation", exact: true }),
	).toHaveAttribute("href", "/navigation");
});

test("panel tabs use manual keyboard activation, roving focus, and retained state", async ({
	page,
}) => {
	await page.goto("/navigation");
	const before = page.url();
	const summary = page.getByRole("tab", { name: "Summary", exact: true });
	const activity = page.getByRole("tab", { name: "Activity", exact: true });
	const note = page.getByRole("tab", { name: "Local note", exact: true });
	await expect(summary).toBeEnabled();
	await summary.focus();
	await page.keyboard.press("ArrowRight");
	await expect(activity).toBeFocused();
	await expect(activity).toHaveAttribute("aria-selected", "false");
	await expect(summary).toHaveAttribute("aria-selected", "true");
	await page.keyboard.press("Tab");
	await expect(
		page.getByRole("tabpanel", { name: "Summary", exact: true }),
	).toBeFocused();
	await activity.focus();
	await page.keyboard.press("Enter");
	await expect(activity).toHaveAttribute("aria-selected", "true");
	await expect(
		page.getByRole("tabpanel", { name: "Activity", exact: true }),
	).toBeVisible();
	await page.keyboard.press("End");
	await expect(note).toBeFocused();
	await expect(activity).toHaveAttribute("aria-selected", "true");
	await page.keyboard.press("Space");
	await expect(note).toHaveAttribute("aria-selected", "true");
	await page.keyboard.press("Tab");
	await expect(
		page.getByRole("tabpanel", { name: "Local note", exact: true }),
	).toBeFocused();
	await page.keyboard.press("Tab");
	await expect(
		page.getByRole("textbox", { name: "Example note", exact: true }),
	).toBeFocused();
	await page.keyboard.type("Keep this panel state");
	await summary.click();
	await expect(
		page.getByRole("textbox", { name: "Example note", exact: true }),
	).toHaveCount(0);
	await note.click();
	await expect(
		page.getByRole("textbox", { name: "Example note", exact: true }),
	).toHaveValue("Keep this panel state");
	await page.keyboard.press("Home");
	await expect(summary).toBeFocused();
	await page.keyboard.press("ArrowLeft");
	await expect(note).toBeFocused();
	await page.keyboard.press("ArrowRight");
	await expect(summary).toBeFocused();
	expect(page.url()).toBe(before);
	await expect(page.getByRole("tabpanel")).toHaveCount(1);
	await expect(page.locator('[role="tab"][tabindex="0"]')).toHaveCount(1);
});

test("contents links focus named headings and project breadcrumbs preserve a meaningful return", async ({
	page,
}) => {
	await page.goto("/navigation");
	const contents = page.getByRole("navigation", {
		name: "On this page",
		exact: true,
	});
	await contents
		.getByRole("link", { name: "In-page tabs", exact: true })
		.focus();
	await page.keyboard.press("Enter");
	await expect(page).toHaveURL(/#panel-tabs-example-heading$/);
	await expect(page.locator("#panel-tabs-example-heading")).toBeFocused();
	await page.goto("/tokens/navigation");
	await page
		.getByRole("link", {
			name: "Open Atlas with an active-projects return context →",
			exact: true,
		})
		.click();
	const breadcrumbs = page.getByRole("navigation", {
		name: "Project path",
		exact: true,
	});
	await expect(breadcrumbs.locator('[aria-current="page"]')).toHaveText(
		"Atlas research",
	);
	await expect(
		breadcrumbs.locator('[aria-current="page"]'),
	).not.toHaveAttribute("href");
	await breadcrumbs
		.getByRole("link", { name: "Projects", exact: true })
		.click();
	await expect(
		page.getByRole("combobox", { name: "Project status", exact: true }),
	).toHaveValue("Active");
	await expect(page.locator(".projects-data-row")).toHaveCount(3);
	const url = new URL(page.url());
	expect(url.searchParams.get("sort")).toBe("name");
	expect(url.searchParams.get("direction")).toBe("asc");
});

test("safe progression distinguishes clean continuation, keep editing, save, and discard", async ({
	page,
}) => {
	await page.goto("/tokens/navigation");
	const proceed = page.getByRole("button", {
		name: "Continue to review",
		exact: true,
	});
	const input = page.getByRole("textbox", {
		name: "Project label",
		exact: true,
	});
	await expect(proceed).toBeEnabled();
	await proceed.click();
	await expect(
		page.getByRole("heading", { name: "Review project label", exact: true }),
	).toBeFocused();
	await expect(
		page.getByRole("heading", {
			name: "Your edits haven't been saved.",
			exact: true,
		}),
	).toHaveCount(0);
	await page
		.getByRole("button", { name: "Return to editing", exact: true })
		.click();
	await expect(input).toBeFocused();
	await input.fill("A clearer label");
	await proceed.click();
	const warning = page.getByRole("heading", {
		name: "Your edits haven't been saved.",
		exact: true,
	});
	await expect(warning).toBeFocused();
	await page.getByRole("button", { name: "Keep editing", exact: true }).click();
	await expect(input).toBeFocused();
	await expect(input).toHaveValue("A clearer label");
	await proceed.click();
	await page
		.getByRole("button", { name: "Save locally and continue", exact: true })
		.click();
	await expect(page.locator("[data-reviewed-label]")).toHaveText(
		"A clearer label",
	);
	await expect(
		page.getByText("Saved in this demo only. Nothing was sent or published.", {
			exact: true,
		}),
	).toBeVisible();
	await page
		.getByRole("button", { name: "Return to editing", exact: true })
		.click();
	await expect(page.locator("[data-transition-status]")).toHaveText(
		"No unsaved changes.",
	);
	await proceed.click();
	await expect(
		page.getByRole("heading", { name: "Review project label", exact: true }),
	).toBeFocused();
	await page
		.getByRole("button", { name: "Return to editing", exact: true })
		.click();
	await input.fill("Unwanted second edit");
	await proceed.click();
	await page
		.getByRole("button", { name: "Discard changes and continue", exact: true })
		.click();
	await expect(page.locator("[data-reviewed-label]")).toHaveText(
		"A clearer label",
	);
	await page
		.getByRole("button", { name: "Return to editing", exact: true })
		.click();
	await input.fill("");
	await proceed.click();
	await page
		.getByRole("button", { name: "Save locally and continue", exact: true })
		.click();
	await expect(input).toBeFocused();
	await expect(input).toHaveAttribute("aria-invalid", "true");
	await expect(
		page.getByText("Error: Enter a project label.", { exact: true }),
	).toBeVisible();
});

test("the isolated continuation rehearsal does not pretend to guard unrelated routes", async ({
	page,
}) => {
	await page.goto("/tokens/navigation");
	await page
		.getByRole("textbox", { name: "Project label", exact: true })
		.fill("Only a local example");
	await page
		.getByRole("navigation", { name: "Workbench spaces" })
		.getByRole("link", { name: "Component lab", exact: true })
		.click();
	await page
		.getByRole("navigation", { name: "Components", exact: true })
		.getByRole("link", { name: "Navigation", exact: true })
		.click();
	await expect(page).toHaveURL(/\/navigation$/);
	await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("navigation stays usable in themes, compact density, forced colors, and narrow layouts", async ({
	page,
}) => {
	await page.goto("/navigation");
	const summary = page.getByRole("tab", { name: "Summary", exact: true });
	for (const theme of ["light", "dark", "solarized-light", "solarized-dark"]) {
		await page
			.getByRole("combobox", { name: "Theme", exact: true })
			.selectOption(theme);
		await expect(summary).toHaveAttribute("aria-selected", "true");
		await expect(
			page
				.getByRole("navigation", { name: "Navigation sections", exact: true })
				.getByRole("link", { name: "Overview", exact: true }),
		).toHaveAttribute("aria-current", "page");
	}
	await page
		.getByRole("combobox", { name: "Density", exact: true })
		.selectOption("compact");
	await expect(summary).toHaveCSS("min-height", "40px");
	await page.emulateMedia({ forcedColors: "active" });
	await expect(summary).toHaveCSS("border-bottom-style", "solid");
	await expect(summary).toHaveCSS("border-bottom-width", "2px");
	await page.setViewportSize({ width: 320, height: 780 });
	expect(
		await page.evaluate(
			() => document.documentElement.scrollWidth <= innerWidth,
		),
	).toBe(true);
	await expect(
		page
			.getByRole("navigation", { name: "Navigation sections", exact: true })
			.getByRole("link", { name: "Settings", exact: true }),
	).toBeVisible();
	await summary.focus();
	await page.keyboard.press("ArrowRight");
	await expect(
		page.getByRole("tab", { name: "Activity", exact: true }),
	).toBeFocused();
});
