import { expect, test } from "@playwright/test";
import { contrastRatio } from "../src/tokens/contrast";

for (const theme of ["solarized-light", "solarized-dark", "dtools"]) {
	test(`${theme} resolves readable surfaces, actions, fields, and colorful feedback`, async ({
		page,
	}) => {
		const errors: string[] = [];
		page.on("pageerror", (error) => errors.push(error.message));
		await page.goto("/patterns/feedback");
		await page
			.getByRole("combobox", { name: "Theme", exact: true })
			.selectOption(theme);
		await expect(page.locator(".workbench")).toHaveAttribute(
			"data-theme",
			theme,
		);
		const pairs = await page.locator(".workbench").evaluate((root) => {
			const style = getComputedStyle(root);
			const canvas = document.createElement("canvas");
			canvas.width = 1;
			canvas.height = 1;
			const context = canvas.getContext("2d");
			if (!context) throw new Error("Canvas unavailable");
			function rgb(name: string): [number, number, number] {
				if (!context) throw new Error("Canvas unavailable");
				const value = style.getPropertyValue(name).trim();
				if (!CSS.supports("color", value))
					throw new Error(`Invalid color: ${name} = ${value}`);
				context.clearRect(0, 0, 1, 1);
				context.fillStyle = value;
				context.fillRect(0, 0, 1, 1);
				const pixel = context.getImageData(0, 0, 1, 1).data;
				if (pixel[3] !== 255) throw new Error(`Non-opaque color: ${name}`);
				return [pixel[0], pixel[1], pixel[2]];
			}
			const pairs: {
				label: string;
				fg: [number, number, number];
				bg: [number, number, number];
				minimum: number;
			}[] = [];
			function add(foreground: string, background: string, minimum = 4.5) {
				pairs.push({
					label: `${foreground} on ${background}`,
					fg: rgb(foreground),
					bg: rgb(background),
					minimum,
				});
			}
			for (let level = 0; level < 4; level++) {
				const background = `--surface-${level}`;
				add(`--text-on-surface-${level}`, background);
				add(`--text-secondary-on-surface-${level}`, background);
				add("--text-muted", background);
				add("--focus-ring", background, 3);
				for (const action of [
					"--action-link-fg",
					"--action-link-hover-fg",
					"--action-link-active-fg",
				])
					add(action, background);
			}
			for (const state of ["bg", "hover-bg", "active-bg"]) {
				add("--action-primary-fg", `--action-primary-${state}`);
				add("--action-secondary-fg", `--action-secondary-${state}`);
			}
			add("--field-fg", "--field-bg");
			add("--field-fg", "--field-readonly-bg");
			add("--field-placeholder", "--field-bg");
			add("--field-error-fg", "--surface-0");
			add("--field-error-fg", "--surface-1");
			add("--field-border", "--field-bg", 3);
			add("--field-invalid-border", "--field-bg", 3);
			for (const intent of [
				"info",
				"success",
				"warning",
				"error",
				"status",
				"toast",
			]) {
				add(`--feedback-${intent}-fg`, `--feedback-${intent}-bg`);
				add("--focus-ring", `--feedback-${intent}-bg`, 3);
			}
			for (const intent of ["info", "success", "warning", "error"]) {
				add(`--feedback-${intent}-border`, `--feedback-${intent}-bg`, 3);
			}
			add("--table-fg", "--table-bg");
			add("--table-secondary", "--table-bg");
			add("--table-header-fg", "--table-header-bg");
			add("--table-row-hover-fg", "--table-row-hover-bg");
			return {
				pairs,
				background: rgb("--surface-0"),
				scheme: style.colorScheme,
			};
		});
		for (const pair of pairs.pairs)
			expect(
				contrastRatio(pair.fg, pair.bg),
				pair.label,
			).toBeGreaterThanOrEqual(pair.minimum);
		if (theme === "solarized-light") {
			expect(pairs.background).toEqual([253, 246, 227]);
			expect(pairs.scheme).toBe("light");
		} else if (theme === "dtools") {
			expect(pairs.background).toEqual([24, 30, 27]);
			expect(pairs.scheme).toBe("dark");
		} else {
			expect(pairs.background).toEqual([0, 43, 54]);
			expect(pairs.scheme).toBe("dark");
		}
		const colors = await page
			.locator(".feedback-meaning-grid .feedback-message")
			.evaluateAll((elements) =>
				elements.map((element) => getComputedStyle(element).borderColor),
			);
		expect(new Set(colors).size).toBe(4);
		await page.setViewportSize({ width: 320, height: 780 });
		expect(
			await page.evaluate(
				() => document.documentElement.scrollWidth <= innerWidth,
			),
		).toBe(true);
		await page.reload();
		await expect(
			page.getByRole("combobox", { name: "Theme", exact: true }),
		).toHaveValue(theme);
		await expect(page.locator(".workbench")).toHaveAttribute(
			"data-theme",
			theme,
		);
		expect(errors).toEqual([]);
	});
}

test("Solarized switches preserve work and neutral comparison contexts stay isolated", async ({
	page,
}) => {
	await page.goto("/patterns/forms");
	const name = page
		.getByRole("form", { name: "Workspace settings" })
		.getByLabel("Workspace name", { exact: true });
	await name.fill("Still editing");
	const theme = page.getByRole("combobox", { name: "Theme", exact: true });
	await expect(theme.locator("option")).toHaveCount(6);
	await page
		.getByRole("combobox", { name: "Density", exact: true })
		.selectOption("compact");
	for (const value of [
		"solarized-light",
		"solarized-dark",
		"dtools",
		"light",
		"dark",
	]) {
		await theme.selectOption(value);
		await expect(name).toHaveValue("Still editing");
		await expect(name).toHaveCSS("min-height", "40px");
	}
	await page
		.getByRole("navigation", { name: "Workbench spaces" })
		.getByRole("link", { name: "Philosophy", exact: true })
		.click();
	await page
		.getByRole("navigation", { name: "Foundations" })
		.getByRole("link", { name: "Surfaces", exact: true })
		.click();
	const specimens = page.locator(".surface-theme, .surface-contrast-patch");
	await expect(specimens).toHaveCount(8);
	const neutral = await specimens.evaluateAll((elements) =>
		elements.map((element) => ({
			bg: getComputedStyle(element).backgroundColor,
			fg: getComputedStyle(element).color,
		})),
	);
	for (const value of ["solarized-light", "solarized-dark"]) {
		await theme.selectOption(value);
		expect(
			await specimens.evaluateAll((elements) =>
				elements.map((element) => ({
					bg: getComputedStyle(element).backgroundColor,
					fg: getComputedStyle(element).color,
				})),
			),
		).toEqual(neutral);
	}
	await page
		.getByRole("navigation", { name: "Workbench spaces" })
		.getByRole("link", { name: "Component lab", exact: true })
		.click();
	await page
		.getByRole("navigation", { name: "Patterns" })
		.getByRole("link", { name: "Data tables", exact: true })
		.click();
	await expect(theme).toHaveValue("solarized-dark");
	const search = page.getByRole("searchbox", {
		name: "Search projects",
		exact: true,
	});
	await search.fill("Atlas");
	await theme.selectOption("solarized-light");
	await expect(search).toHaveValue("Atlas");
	await expect(page.locator(".projects-data-row")).toHaveCount(1);
	await page.setViewportSize({ width: 320, height: 780 });
	expect(
		await page.evaluate(
			() => document.documentElement.scrollWidth <= innerWidth,
		),
	).toBe(true);
});
