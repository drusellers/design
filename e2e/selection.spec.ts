import { expect, test } from "@playwright/test";

test("selection guide keeps cardinality, grouping, and commit behavior explicit", async ({
	page,
}) => {
	await page.goto("/");
	await page
		.getByRole("navigation", { name: "Workbench spaces" })
		.getByRole("link", { name: "Component lab", exact: true })
		.click();
	await page
		.getByRole("navigation", { name: "Components", exact: true })
		.getByRole("link", { name: "Selection controls", exact: true })
		.click();
	await expect(page.locator("h1")).toHaveText(
		"Make the choice—and its effect—clear.",
	);
	await expect(
		page
			.getByRole("table", { name: "Choosing a selection control", exact: true })
			.getByRole("row"),
	).toHaveCount(5);
	await expect(
		page
			.getByRole("table", {
				name: "Frozen selection control states",
				exact: true,
			})
			.getByRole("row"),
	).toHaveCount(6);
	await expect(page.getByRole("checkbox")).toHaveCount(5);
	await expect(page.getByRole("radio")).toHaveCount(2);
	await expect(page.getByRole("switch")).toHaveCount(1);
	await expect(
		page.getByRole("checkbox", { name: "SMS", exact: true }),
	).toBeDisabled();
	await expect(
		page.getByText(
			"Unavailable in this example: no phone number is configured.",
			{ exact: true },
		),
	).toBeVisible();
	await expect(
		page.getByRole("group", {
			name: "Delivery timing (choose one)",
			exact: true,
		}),
	).toBeVisible();
	await expect(page.getByRole("status")).toBeEmpty();
});

test("aggregate mixed/all/none state drives only available channels and errors link to the group", async ({
	page,
}) => {
	await page.goto("/selection");
	const all = page.getByRole("checkbox", {
		name: "Select all available channels",
		exact: true,
	});
	await expect(all).toBeEnabled();
	await expect(all).toBeChecked({ indeterminate: true });
	await all.click();
	for (const name of ["Email", "In-app inbox", "Webhook"])
		await expect(
			page.getByRole("checkbox", { name, exact: true }),
		).toBeChecked();
	await expect(all).toBeChecked();
	await expect(
		page.getByRole("checkbox", { name: "SMS", exact: true }),
	).not.toBeChecked();
	await all.click();
	await expect(all).not.toBeChecked();
	await page
		.getByRole("button", { name: "Save preferences", exact: true })
		.click();
	await expect(page.locator(".selection-error-summary")).toBeFocused();
	await page
		.getByRole("link", {
			name: "Channels: Choose at least one available channel.",
			exact: true,
		})
		.click();
	const email = page.getByRole("checkbox", { name: "Email", exact: true });
	await expect(email).toBeFocused();
	await expect(email).toHaveAttribute(
		"aria-describedby",
		/selection-channels-error/,
	);
	await page.keyboard.press("Space");
	await page
		.getByRole("checkbox", { name: "In-app inbox", exact: true })
		.check();
	await expect(all).toBeChecked({ indeterminate: true });
	await page
		.getByRole("button", { name: "Save preferences", exact: true })
		.click();
	await expect(page.locator("[data-saved-preferences]")).toHaveText(
		"Saved example: Email, In-app inbox · Digest · Weekly",
	);
	await expect(page.getByRole("status")).toHaveText(
		"Preferences saved for this demo only. Nothing was sent or persisted.",
	);
});

test("native radio arrows change one choice without submitting and inactive selects stay out of the form", async ({
	page,
}) => {
	await page.goto("/selection");
	const form = page.getByRole("form", {
		name: "Notification preference example",
		exact: true,
	});
	const digest = page.getByRole("radio", { name: "In a digest", exact: true });
	const immediate = page.getByRole("radio", {
		name: "As events happen",
		exact: true,
	});
	const url = page.url();
	await page
		.getByRole("combobox", { name: "Digest frequency", exact: true })
		.selectOption("daily");
	await digest.focus();
	await page.keyboard.press("ArrowLeft");
	await expect(immediate).toBeFocused();
	await expect(immediate).toBeChecked();
	await expect(digest).not.toBeChecked();
	await expect(page.locator("#selection-frequency")).toBeDisabled();
	expect(
		await form.evaluate((element) => {
			if (!(element instanceof HTMLFormElement))
				throw new Error("Expected form");
			return new FormData(element).has("frequency");
		}),
	).toBe(false);
	await page.keyboard.press("ArrowRight");
	await expect(digest).toBeChecked();
	await expect(
		page.getByRole("combobox", { name: "Digest frequency", exact: true }),
	).toHaveValue("daily");
	await immediate.check();
	await page
		.getByRole("button", { name: "Save preferences", exact: true })
		.click();
	await expect(page.locator("[data-saved-preferences]")).toHaveText(
		"Saved example: Email · As events happen",
	);
	await digest.check();
	await page
		.getByRole("button", { name: "Cancel changes", exact: true })
		.click();
	await expect(immediate).toBeChecked();
	await expect(page.locator("#selection-frequency")).toBeDisabled();
	expect(page.url()).toBe(url);
});

test("a required radio group has linked errors and cancel restores the last successful save", async ({
	page,
}) => {
	await page.goto("/selection");
	await page
		.getByRole("button", {
			name: "Clear timing for validation demo",
			exact: true,
		})
		.click();
	await page
		.getByRole("button", { name: "Save preferences", exact: true })
		.click();
	await expect(page.locator(".selection-error-summary")).toBeFocused();
	await expect(
		page.getByText("Error: Choose when notifications arrive.", { exact: true }),
	).toBeVisible();
	await page
		.getByRole("link", {
			name: "Delivery timing: Choose when notifications arrive.",
			exact: true,
		})
		.click();
	const immediate = page.getByRole("radio", {
		name: "As events happen",
		exact: true,
	});
	await expect(immediate).toBeFocused();
	await expect(immediate).toHaveAttribute("aria-invalid", "true");
	await page.keyboard.press("Space");
	await page
		.getByRole("button", { name: "Save preferences", exact: true })
		.click();
	await expect(page.locator(".selection-error-summary")).toHaveCount(0);
	await page.getByRole("radio", { name: "In a digest", exact: true }).check();
	await page.getByRole("checkbox", { name: "Webhook", exact: true }).check();
	await page
		.getByRole("button", { name: "Cancel changes", exact: true })
		.click();
	await expect(immediate).toBeChecked();
	await expect(
		page.getByRole("checkbox", { name: "Webhook", exact: true }),
	).not.toBeChecked();
});

test("switches keep a stable name, apply immediately, and leave staged preferences alone", async ({
	page,
}) => {
	await page.goto("/selection");
	const control = page.getByRole("switch", {
		name: "Include completed projects",
		exact: true,
	});
	await expect(control).toBeEnabled();
	const saved = await page.locator("[data-saved-preferences]").textContent();
	await expect(page.locator("[data-project-count]")).toContainText(
		"3 projects",
	);
	await control.focus();
	await page.keyboard.press("Space");
	await expect(control).toBeChecked();
	await expect(control).toBeFocused();
	await expect(page.locator("[data-project-count]")).toContainText(
		"4 projects",
	);
	await expect(page.getByRole("status")).toHaveText(
		"Project preview updated. 4 projects shown.",
	);
	await expect(control.locator("..").locator(".choice-state")).toHaveText("On");
	await page.keyboard.press("Space");
	await expect(control).not.toBeChecked();
	await expect(page.locator("[data-project-count]")).toContainText(
		"3 projects",
	);
	expect(await page.locator("[data-saved-preferences]").textContent()).toBe(
		saved,
	);
});

test("native submission includes only checked named controls, not aggregate or disabled choices", async ({
	page,
}) => {
	await page.goto("/selection");
	await page
		.getByRole("checkbox", {
			name: "Select all available channels",
			exact: true,
		})
		.click();
	const data = await page
		.getByRole("form", { name: "Notification preference example", exact: true })
		.evaluate((element) => {
			if (!(element instanceof HTMLFormElement))
				throw new Error("Expected form");
			const data = new FormData(element);
			return {
				channels: data.getAll("channels"),
				delivery: data.get("delivery"),
				frequency: data.get("frequency"),
				keys: [...data.keys()],
			};
		});
	expect(data.channels).toEqual(["email", "in-app", "webhook"]);
	expect(data.delivery).toBe("digest");
	expect(data.frequency).toBe("weekly");
	expect(data.keys).toEqual([
		"channels",
		"channels",
		"channels",
		"delivery",
		"frequency",
	]);
	await expect(page.locator("input[readonly]")).toHaveCount(0);
});

test("choice state survives themes/density and forced colors restore a native switch indicator", async ({
	page,
}) => {
	await page.goto("/selection");
	const all = page.getByRole("checkbox", {
		name: "Select all available channels",
		exact: true,
	});
	const email = page.getByRole("checkbox", { name: "Email", exact: true });
	const control = page.getByRole("switch", {
		name: "Include completed projects",
		exact: true,
	});
	for (const theme of ["light", "dark", "solarized-light", "solarized-dark"]) {
		await page
			.getByRole("combobox", { name: "Theme", exact: true })
			.selectOption(theme);
		await expect(all).toBeChecked({ indeterminate: true });
		await expect(email).toBeChecked();
		const off = await control.evaluate(
			(element) => getComputedStyle(element).backgroundColor,
		);
		await control.check();
		expect(
			await control.evaluate(
				(element) => getComputedStyle(element).backgroundColor,
			),
		).not.toBe(off);
		await control.uncheck();
	}
	await page
		.getByRole("combobox", { name: "Density", exact: true })
		.selectOption("compact");
	await expect(email.locator("..")).toHaveCSS("min-height", "40px");
	await expect(email).toHaveCSS("width", "20px");
	await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" });
	await expect(control).toHaveCSS("appearance", "auto");
	expect(
		await control.evaluate(
			(element) => getComputedStyle(element, "::before").display,
		),
	).toBe("none");
	await control.focus();
	await page.keyboard.press("Space");
	await expect(control).toBeChecked();
	await page.setViewportSize({ width: 320, height: 780 });
	expect(
		await page.evaluate(
			() => document.documentElement.scrollWidth <= innerWidth,
		),
	).toBe(true);
});
