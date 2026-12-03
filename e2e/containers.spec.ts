import { expect, test } from "@playwright/test";
import { contrastRatio, relativeLuminance } from "../src/tokens/contrast";

test("containers document CSS-owned roles and draw proportional windows on a common ruler", async ({
	page,
}) => {
	const errors: string[] = [];
	page.on("pageerror", (error) => errors.push(error.message));
	await page.goto("/");
	await page
		.getByRole("navigation", { name: "Structure & usability" })
		.getByRole("link", { name: "Containers", exact: true })
		.click();
	await expect(page.locator("h1")).toHaveText(
		"Give the content a comfortable boundary.",
	);
	await expect(
		page
			.getByRole("table", { name: "Reading, Page, and Screen container roles" })
			.getByRole("row"),
	).toHaveCount(4);
	await expect(page.locator("[data-reading-maximum]")).toHaveText("672");
	await expect(page.locator("[data-page-maximum]")).toHaveText("1440");
	await expect(page.locator(".container-window-diagram")).toHaveCount(4);
	const diagrams = await page
		.locator(".container-window-diagram")
		.evaluateAll((elements) =>
			elements.map((element) => ({
				id: element.getAttribute("data-window"),
				viewBox: element.getAttribute("viewBox"),
				page: element
					.querySelector(".container-band-page")
					?.getAttribute("width"),
				reading: element
					.querySelector(".container-band-reading")
					?.getAttribute("width"),
				screen: element
					.querySelector(".container-band-screen")
					?.getAttribute("width"),
			})),
		);
	expect(diagrams.map((item) => item.viewBox?.split(" ")[2])).toEqual([
		"4112",
		"4112",
		"4112",
		"4112",
	]);
	expect(diagrams.find((item) => item.id === "mobile")?.reading).toBe("342");
	expect(diagrams.find((item) => item.id === "4k")?.screen).toBe("2560");
	expect(diagrams.find((item) => item.id === "5k")?.screen).toBe("2560");
	expect(diagrams.find((item) => item.id === "5k2k")?.page).toBe("1440");
	await expect(page.locator('[data-window="5k2k"]')).toHaveAccessibleName(
		/estimated window 4096 by 1728.*Page outer width 1440, reading width 672/,
	);
	expect(errors).toEqual([]);
});

test("diagram roles stay visually distinct and directly labeled in every theme", async ({
	page,
}) => {
	await page.goto("/tokens/containers");
	const diagram = page.locator('[data-window="4k"]');
	await expect(
		diagram.locator(".container-diagram-label").first(),
	).toBeVisible();
	expect(
		await diagram.locator(".container-diagram-label text").allTextContents(),
	).toEqual(["Screen", "Page", "Reading"]);
	let baseline: number[][] | undefined;
	for (const theme of ["light", "dark", "solarized-light", "solarized-dark"]) {
		await page
			.getByRole("combobox", { name: "Theme", exact: true })
			.selectOption(theme);
		const colors = await diagram.evaluate((element) => {
			const canvas = document.createElement("canvas");
			canvas.width = 1;
			canvas.height = 1;
			const context = canvas.getContext("2d");
			if (!context) throw new Error("Canvas unavailable");
			function rgb(color: string): [number, number, number] {
				if (!context) throw new Error("Canvas unavailable");
				context.fillStyle = color;
				context.fillRect(0, 0, 1, 1);
				const pixel = context.getImageData(0, 0, 1, 1).data;
				return [pixel[0], pixel[1], pixel[2]];
			}
			const label = element.querySelector("text");
			if (!label) throw new Error("Missing direct label");
			return {
				text: rgb(getComputedStyle(label).fill),
				fills: ["screen", "page", "reading"].map((role) => {
					const band = element.querySelector(`.container-band-${role}`);
					if (!band) throw new Error("Missing band");
					return rgb(getComputedStyle(band).fill);
				}),
			};
		});
		for (const fill of colors.fills)
			expect(contrastRatio(colors.text, fill)).toBeGreaterThanOrEqual(4.5);
		for (const fill of colors.fills) {
			// Keep the palette muted instead of drifting back to three saturated hues.
			expect(Math.max(...fill) - Math.min(...fill)).toBeLessThan(32);
		}
		const luminances = colors.fills.map(relativeLuminance);
		for (let i = 1; i < luminances.length; i++) {
			expect(luminances[i - 1] - luminances[i]).toBeGreaterThan(0.14);
		}
		if (baseline) expect(colors.fills).toEqual(baseline);
		baseline = colors.fills;
	}
	await page.setViewportSize({ width: 320, height: 780 });
	await expect(
		diagram.locator(".container-diagram-label").first(),
	).toBeHidden();
	await expect(
		page.getByRole("list", { name: "Container diagram legend" }),
	).toBeVisible();
	expect(
		await page.evaluate(
			() => document.documentElement.scrollWidth <= innerWidth,
		),
	).toBe(true);
});

test("half and third desktop windows keep height, ruler, and phone mapping unchanged", async ({
	page,
}) => {
	await page.goto("/tokens/containers");
	const desktop = page.locator('[data-window="4k"]');
	const phone = page.locator('[data-window="mobile"]');
	await expect(desktop).toBeVisible();
	const phoneBefore = await phone.getAttribute("aria-label");
	const viewBox = await desktop.getAttribute("viewBox");
	await page
		.getByRole("combobox", { name: "Desktop window", exact: true })
		.selectOption("0.5");
	await expect(desktop).toHaveAccessibleName(
		/estimated window 1280 by 1440.*Page outer width 1280, reading width 672/,
	);
	expect(await desktop.getAttribute("viewBox")).toBe(viewBox);
	await page
		.getByRole("combobox", { name: "Desktop window", exact: true })
		.selectOption(String(1 / 3));
	await expect(desktop).toHaveAccessibleName(
		/estimated window 853 by 1440.*Page outer width 853, reading width 672/,
	);
	await expect(page.locator('[data-window="5k2k"]')).toHaveAccessibleName(
		/estimated window 1365 by 1728/,
	);
	expect(await phone.getAttribute("aria-label")).toBe(phoneBefore);
});

test("real nested containers change line length without changing content, type, or structure", async ({
	page,
}) => {
	await page.setViewportSize({ width: 1920, height: 1100 });
	await page.goto("/tokens/containers");
	const specimen = page.getByRole("region", {
		name: "Workspace container example",
	});
	const copy = specimen.locator("article");
	const cap = page.getByRole("button", { name: "Constrain reading width" });
	await expect(cap).toBeEnabled();
	await expect(copy).toHaveCSS("max-width", "672px");
	const content = await copy.textContent();
	const typeSize = await copy
		.locator("p")
		.last()
		.evaluate((element) => getComputedStyle(element).fontSize);
	const before = await copy.evaluate(
		(element) => element.getBoundingClientRect().width,
	);
	await expect(page.locator("[data-container-readout]")).toContainText(
		"Reading 672 CSS px",
	);
	await cap.click();
	await expect(cap).toHaveAttribute("aria-pressed", "false");
	const after = await copy.evaluate(
		(element) => element.getBoundingClientRect().width,
	);
	expect(after).toBeGreaterThan(before);
	expect(await copy.textContent()).toBe(content);
	expect(
		await copy
			.locator("p")
			.last()
			.evaluate((element) => getComputedStyle(element).fontSize),
	).toBe(typeSize);
	await page.getByRole("button", { name: "Show container boundaries" }).click();
	await expect(specimen).toHaveAttribute("data-guides", "off");
	expect(
		await copy.evaluate((element) => element.getBoundingClientRect().width),
	).toBe(after);
	await cap.click();
	await expect(copy).toHaveCSS("max-width", "672px");
	await copy.getByRole("link", { name: "Review workspace settings" }).click();
	await expect(
		page.getByRole("form", { name: "Workspace settings" }),
	).toBeVisible();
});

test("container guides follow CSS text size, preserve controls across themes, and reflow on mobile", async ({
	page,
}) => {
	await page.goto("/tokens/containers");
	const split = page.getByRole("combobox", {
		name: "Desktop window",
		exact: true,
	});
	await split.selectOption("0.5");
	for (const theme of ["dark", "solarized-light", "solarized-dark", "light"]) {
		await page
			.getByRole("combobox", { name: "Theme", exact: true })
			.selectOption(theme);
		await expect(split).toHaveValue("0.5");
	}
	await page.evaluate(() => {
		document.documentElement.style.fontSize = "20px";
	});
	await expect(page.locator("[data-reading-maximum]")).toHaveText("840");
	await expect(page.locator("[data-page-maximum]")).toHaveText("1800");
	await expect(
		page.locator('[data-window="5k2k"] .container-band-reading'),
	).toHaveAttribute("width", "840");
	await page
		.getByRole("combobox", { name: "Density", exact: true })
		.selectOption("compact");
	await page.setViewportSize({ width: 320, height: 780 });
	expect(
		await page.evaluate(
			() => document.documentElement.scrollWidth <= innerWidth,
		),
	).toBe(true);
	const geometry = await page
		.locator(".container-live-window")
		.evaluate((element) => {
			const page = element.querySelector(".container-live-page");
			const reading = element.querySelector(".container-live-copy");
			if (!page || !reading) throw new Error("Missing nested containers");
			return {
				available: element.getBoundingClientRect().width,
				page: page.getBoundingClientRect().width,
				reading: reading.getBoundingClientRect().width,
				gutter: Number.parseFloat(getComputedStyle(page).paddingLeft),
			};
		});
	expect(geometry.page).toBeLessThanOrEqual(geometry.available);
	expect(geometry.reading).toBeCloseTo(geometry.page - geometry.gutter * 2, 1);
	await page
		.getByRole("region", { name: "Scrollable container role guide" })
		.focus();
	await expect(
		page.getByRole("region", { name: "Scrollable container role guide" }),
	).toBeFocused();
});
