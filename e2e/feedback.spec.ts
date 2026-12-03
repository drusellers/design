import { expect, test } from "@playwright/test";

test("static feedback is quiet, and inline errors and success use separate announcement channels", async ({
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
		.getByRole("link", { name: "Feedback & status" })
		.click();
	await expect(page.locator("h1")).toHaveText(
		"Say what happened. Keep the next step clear.",
	);
	await expect(
		page
			.getByRole("table", { name: "Feedback placement guide" })
			.getByRole("row"),
	).toHaveCount(6);
	await expect(
		page.locator(".feedback-meaning-grid .feedback-message"),
	).toHaveCount(4);
	await expect(page.getByRole("status")).toBeEmpty();
	await expect(page.getByRole("alert")).toBeEmpty();
	const form = page.getByRole("form", { name: "Inline feedback example" });
	await form.getByLabel("Display name", { exact: true }).fill("");
	await form.getByRole("button", { name: "Save display name" }).click();
	await expect(page.getByRole("alert")).toContainText("Enter a display name");
	await expect(
		form.getByLabel("Display name", { exact: true }),
	).toHaveAttribute("aria-invalid", "true");
	await expect(form.getByLabel("Display name", { exact: true })).toBeFocused();
	await form.getByLabel("Display name", { exact: true }).fill("A clear name");
	await form.getByRole("button", { name: "Save display name" }).click();
	await expect(page.getByRole("status")).toContainText(
		"Display name saved as “A clear name”",
	);
	await expect(page.getByRole("alert")).toBeEmpty();
	await expect(form.locator(".feedback-message")).toContainText(
		"Success: Name updated",
	);
	expect(errors).toEqual([]);
});

test("unresolved banners cannot be dismissed and a blocking condition affects only its own task", async ({
	page,
}) => {
	await page.goto("/patterns/feedback");
	const scope = page.getByRole("region", { name: "Workspace banner example" });
	const trigger = page.getByRole("button", { name: "Show page banner" });
	await trigger.click();
	await expect(scope).toContainText("Sharing is paused");
	await expect(
		scope.getByRole("button", { name: "Save workspace" }),
	).toBeEnabled();
	await expect(
		scope.getByRole("button", { name: "Dismiss notice" }),
	).toHaveCount(0);
	await expect(page.getByRole("status")).toContainText("Sharing is paused");
	await scope.getByRole("button", { name: "Resolve demo issue" }).click();
	await expect(trigger).toBeFocused();
	await page
		.getByRole("combobox", { name: "Banner scenario", exact: true })
		.selectOption("error");
	await trigger.click();
	await expect(
		scope.getByRole("button", { name: "Save workspace" }),
	).toBeDisabled();
	await expect(
		page.getByRole("button", { name: "Save display name" }),
	).toBeEnabled();
	await expect(page.getByRole("alert")).toContainText("Workspace is read-only");
	await scope.getByRole("button", { name: "Resolve demo issue" }).click();
	await expect(
		scope.getByRole("button", { name: "Save workspace" }),
	).toBeEnabled();
	await expect(page.getByRole("alert")).toBeEmpty();
	await page
		.getByRole("combobox", { name: "Banner scenario", exact: true })
		.selectOption("info");
	await trigger.click();
	await scope.getByRole("button", { name: "Dismiss notice" }).click();
	await expect(scope.locator(".feedback-message")).toHaveCount(0);
	await expect(trigger).toBeFocused();
});

test("confirmation toasts don't steal focus, stack, or erase the persistent outcome", async ({
	page,
}) => {
	await page.goto("/patterns/feedback");
	const trigger = page.getByRole("button", { name: "Show confirmation toast" });
	await expect(trigger).toBeEnabled();
	await trigger.focus();
	await page.keyboard.press("Space");
	const toast = page.getByRole("region", {
		name: "Confirmation toast",
		exact: true,
	});
	await expect(toast).toBeVisible();
	await expect(trigger).toBeFocused();
	await expect(page.getByRole("status")).toHaveText(
		"View preference saved for this demo.",
	);
	await page.keyboard.press("Tab");
	await expect(
		toast.getByRole("button", { name: "Dismiss confirmation" }),
	).toBeFocused();
	await page.keyboard.press("Space");
	await expect(toast).toHaveCount(0);
	await expect(trigger).toBeFocused();
	await expect(page.locator("[data-last-confirmation]")).toHaveText(
		"View preference saved for this demo.",
	);
	await trigger.click();
	await trigger.click();
	await expect(toast).toHaveCount(1);
	await expect(page.getByRole("status").locator("span")).toHaveCount(1);
});

test("status labels persist without live roles and empty states offer relevant recovery", async ({
	page,
}) => {
	await page.goto("/patterns/feedback");
	await expect(page.locator(".feedback-status-label")).not.toHaveAttribute(
		"role",
	);
	await page
		.getByRole("combobox", { name: "Set review status", exact: true })
		.selectOption("paused");
	await expect(page.locator(".feedback-status-label")).toContainText("Paused");
	await expect(page.getByRole("status")).toContainText(
		"Review status changed to Paused",
	);
	const views = page.getByRole("region", { name: "Saved views example" });
	await expect(
		views.getByRole("heading", { name: "No saved views yet." }),
	).toBeVisible();
	await views.getByRole("button", { name: "Create an example view" }).click();
	await expect(
		views.getByRole("link", { name: "Active projects" }),
	).toBeVisible();
	await page
		.getByRole("combobox", { name: "Collection example", exact: true })
		.selectOption("filtered");
	await expect(
		views.getByRole("heading", { name: "No matching saved views." }),
	).toBeVisible();
	await views.getByRole("button", { name: "Clear example filter" }).click();
	await expect(
		views.getByRole("link", { name: "Active projects" }),
	).toBeVisible();
	await page
		.getByRole("combobox", { name: "Collection example", exact: true })
		.selectOption("unavailable");
	await expect(page.getByRole("alert")).toContainText(
		"Saved views couldn't be loaded",
	);
	await views.getByRole("button", { name: "Retry saved views" }).click();
	await expect(page.getByRole("status")).toHaveText("Loading saved views…");
	await expect(
		views.getByRole("link", { name: "Active projects" }),
	).toBeVisible();
	await expect(page.getByRole("status")).toContainText("Saved views loaded");
	await views.getByRole("link", { name: "Active projects" }).click();
	await expect(
		page.getByRole("combobox", { name: "Project status", exact: true }),
	).toHaveValue("Active");
	await expect(page.locator(".projects-data-row")).toHaveCount(3);
});

test("feedback works in dark compact mode and the toast fits a narrow viewport", async ({
	page,
}) => {
	await page.goto("/patterns/feedback");
	const message = page
		.locator(".feedback-meaning-grid .feedback-message")
		.first();
	const before = await message.evaluate(
		(element) => getComputedStyle(element).backgroundColor,
	);
	await page
		.getByRole("combobox", { name: "Theme", exact: true })
		.selectOption("dark");
	expect(
		await message.evaluate(
			(element) => getComputedStyle(element).backgroundColor,
		),
	).not.toBe(before);
	await page
		.getByRole("combobox", { name: "Density", exact: true })
		.selectOption("compact");
	await expect(page.getByLabel("Display name", { exact: true })).toHaveCSS(
		"min-height",
		"40px",
	);
	await page.setViewportSize({ width: 320, height: 780 });
	await page.getByRole("button", { name: "Show confirmation toast" }).click();
	expect(
		await page.evaluate(
			() => document.documentElement.scrollWidth <= innerWidth,
		),
	).toBe(true);
	await expect(page.locator(".feedback-toast")).toHaveCSS("position", "static");
	await page.locator(".feedback-toast").scrollIntoViewIfNeeded();
	const bounds = await page.locator(".feedback-toast").evaluate((element) => {
		const rect = element.getBoundingClientRect();
		return {
			left: rect.left,
			right: rect.right,
			bottom: rect.bottom,
			viewportHeight: innerHeight,
			viewportWidth: innerWidth,
		};
	});
	expect(bounds.left).toBeGreaterThanOrEqual(0);
	expect(bounds.right).toBeLessThanOrEqual(bounds.viewportWidth);
	expect(bounds.bottom).toBeLessThanOrEqual(bounds.viewportHeight);
});
