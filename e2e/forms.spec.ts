import { expect, test } from "@playwright/test";

test("forms group the task and associate an error summary with invalid fields", async ({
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
		.getByRole("link", { name: "Forms", exact: true })
		.click();
	await expect(page.locator("h1")).toHaveText("A form is a conversation.");
	const form = page.getByRole("form", { name: "Workspace settings" });
	await expect(
		form.getByRole("group", { name: "Workspace details" }),
	).toBeVisible();
	await expect(
		form.getByRole("group", { name: "Contact details" }),
	).toBeVisible();
	await expect(
		form.getByRole("button", { name: "Save changes", exact: true }),
	).toBeDisabled();
	await form.getByLabel("Workspace name", { exact: true }).fill("");
	await form.getByLabel("Contact name", { exact: true }).fill("");
	await form.getByLabel("Contact email", { exact: true }).fill("broken");
	await expect(form.getByRole("alert")).toHaveCount(0);
	await form.getByRole("button", { name: "Save changes", exact: true }).click();
	const summary = form.getByRole("alert", { name: "Check these fields" });
	await expect(summary).toBeFocused();
	await expect(summary.getByRole("link")).toHaveCount(3);
	await expect(form.getByRole("alert")).toHaveCount(1);
	const email = form.getByLabel("Contact email", { exact: true });
	await expect(email).toHaveAttribute("type", "email");
	await expect(email).toHaveAttribute("aria-invalid", "true");
	await expect(email).toHaveAttribute(
		"aria-describedby",
		"settings-contact-email-hint settings-contact-email-error",
	);
	await summary
		.getByRole("link", { name: "Workspace name: Enter a workspace name." })
		.click();
	await expect(
		form.getByLabel("Workspace name", { exact: true }),
	).toBeFocused();
	await form.getByLabel("Workspace name", { exact: true }).fill("Fixed name");
	await expect(summary.getByRole("link")).toHaveCount(2);
	await expect(email).toHaveValue("broken");
	expect(errors).toEqual([]);
});

test("save establishes a new baseline and cancel restores that baseline", async ({
	page,
}) => {
	const posts: string[] = [];
	page.on("request", (request) => {
		if (request.method() === "POST") posts.push(request.url());
	});
	await page.goto("/patterns/forms");
	const form = page.getByRole("form", { name: "Workspace settings" });
	const name = form.getByLabel("Workspace name", { exact: true });
	await name.fill("  A better workspace  ");
	await form.getByRole("button", { name: "Save changes", exact: true }).click();
	await expect(
		form.getByRole("button", { name: "Saving changes…" }),
	).toHaveAttribute("aria-busy", "true");
	await expect(name).toBeDisabled();
	await expect(
		page.getByRole("combobox", { name: "Simulated save result", exact: true }),
	).toBeDisabled();
	await expect(form.getByRole("status")).toHaveText(
		"Settings saved for this demo. No unsaved changes.",
	);
	await expect(name).toHaveValue("A better workspace");
	await expect(
		form.getByRole("button", { name: "Save changes", exact: true }),
	).toBeDisabled();
	await name.fill("An edit to discard");
	await form.getByRole("button", { name: "Cancel changes" }).click();
	await expect(name).toHaveValue("A better workspace");
	await expect(form.getByRole("status")).toContainText(
		"Restored the last saved settings",
	);
	expect(posts).toEqual([]);
});

test("failed saves preserve edits, allow retry, and leave the saved baseline unchanged", async ({
	page,
}) => {
	await page.goto("/patterns/forms");
	const form = page.getByRole("form", { name: "Workspace settings" });
	const name = form.getByLabel("Workspace name", { exact: true });
	await name.fill("A draft worth keeping");
	await page
		.getByRole("combobox", { name: "Simulated save result", exact: true })
		.selectOption("failure");
	await form.getByRole("button", { name: "Save changes", exact: true }).click();
	await expect(form.getByRole("alert", { name: "Save failed" })).toContainText(
		"Your edits are still here.",
	);
	await expect(name).toHaveValue("A draft worth keeping");
	await expect(name).toBeEditable();
	await form.getByRole("button", { name: "Cancel changes" }).click();
	await expect(name).toHaveValue("Design workbench");
	await expect(form.getByRole("alert")).toHaveCount(0);
	await name.fill("Retry succeeds");
	await form.getByRole("button", { name: "Save changes", exact: true }).click();
	await expect(form.getByRole("alert", { name: "Save failed" })).toBeVisible();
	await page
		.getByRole("combobox", { name: "Simulated save result", exact: true })
		.selectOption("success");
	await form.getByRole("button", { name: "Save changes", exact: true }).click();
	await expect(form.getByRole("status")).toContainText(
		"Settings saved for this demo",
	);
	await expect(form.getByRole("alert")).toHaveCount(0);
	await expect(name).toHaveValue("Retry succeeds");
});

test("form state survives theme and density changes and fits a narrow viewport", async ({
	page,
}) => {
	await page.goto("/patterns/forms");
	const form = page.getByRole("form", { name: "Workspace settings" });
	const name = form.getByLabel("Workspace name", { exact: true });
	await name.fill("Still editing");
	await expect(form.locator(".forms-fields").first()).toHaveCSS(
		"row-gap",
		"16px",
	);
	const before = await form.evaluate(
		(element) => getComputedStyle(element).backgroundColor,
	);
	await page
		.getByRole("combobox", { name: "Theme", exact: true })
		.selectOption("dark");
	expect(
		await form.evaluate((element) => getComputedStyle(element).backgroundColor),
	).not.toBe(before);
	await expect(name).toHaveValue("Still editing");
	await page
		.getByRole("combobox", { name: "Density", exact: true })
		.selectOption("compact");
	await expect(form.locator(".forms-fields").first()).toHaveCSS(
		"row-gap",
		"12px",
	);
	await expect(name).toHaveCSS("min-height", "40px");
	await expect(name).toHaveValue("Still editing");
	await name.focus();
	await page.keyboard.press("Tab");
	await expect(
		form.getByLabel("Reference code (optional)", { exact: true }),
	).toBeFocused();
	await page.setViewportSize({ width: 320, height: 780 });
	expect(
		await page.evaluate(
			() => document.documentElement.scrollWidth <= innerWidth,
		),
	).toBe(true);
});
