import { expect, test } from "@playwright/test";

test("collapsible toggles with mouse and keyboard, retaining content and independent state", async ({
	page,
}) => {
	await page.goto("/collapsibles");
	await expect(
		page.getByRole("combobox", { name: "Theme", exact: true }),
	).toBeEnabled();
	const details = page.locator(".control-collapsible").filter({
		has: page.locator("summary", { hasText: "Project details" }),
	});
	const trigger = details.locator("summary");
	const note = details.getByRole("textbox", { name: "Project note" });
	const checklist = page.locator(".control-collapsible").filter({
		has: page.locator("summary", { hasText: "Review checklist" }),
	});

	await expect(details).not.toHaveAttribute("open");
	await expect(note).not.toBeVisible();
	await expect(checklist).toHaveAttribute("open", "");
	await trigger.click();
	await expect(note).toBeVisible();
	await note.fill("Keep this draft");
	await trigger.focus();
	await page.keyboard.press("Space");
	await expect(note).not.toBeVisible();
	await expect(trigger).toBeFocused();
	await page.keyboard.press("Tab");
	await expect(checklist.locator("summary")).toBeFocused();
	await trigger.focus();
	await page.keyboard.press("Enter");
	await expect(note).toHaveValue("Keep this draft");
	await expect(checklist).toHaveAttribute("open", "");
	await checklist.locator("summary").click();
	await expect(details).toHaveAttribute("open", "");
	await expect(checklist).not.toHaveAttribute("open");

	await page.setViewportSize({ width: 320, height: 780 });
	expect(
		await page.evaluate(
			() => document.documentElement.scrollWidth <= innerWidth,
		),
	).toBe(true);
});
