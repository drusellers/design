import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { parseTokens } from "./parseTokens";
import { tokenFiles } from "./tokenFiles";
import { validateTokens } from "./validateTokens";

const sources = tokenFiles.map((file) => ({
	file,
	css: readFileSync(resolve(file), "utf8"),
}));
const tokens = parseTokens(sources);

describe("actual token CSS", () => {
	it("has no unresolved aliases or duplicate scope declarations", () => {
		expect(validateTokens(tokens)).toEqual([]);
	});
	it("documents the same token files in the same order as the app stylesheet", () => {
		const css = readFileSync("src/styles/index.css", "utf8");
		const imported = [...css.matchAll(/@import "\.\/(tokens\/[^"]+)";/g)].map(
			(match) => `src/styles/${match[1]}`,
		);
		expect(imported).toEqual(tokenFiles);
	});
	it("has all six typography roles, with matching weights", () => {
		for (const role of ["heading", "body", "ui", "micro", "numeric", "code"]) {
			expect(tokens.some((token) => token.name === `--font-${role}`)).toBe(
				true,
			);
			expect(tokens.some((token) => token.name === `--weight-${role}`)).toBe(
				true,
			);
		}
	});
	it("pairs every size with leading and tracking", () => {
		const sizes = tokens.filter(
			(token) =>
				token.group === "Typography / Size" && !token.name.includes("--", 2),
		);
		expect(sizes).toHaveLength(12);
		for (const size of sizes) {
			expect(
				tokens.some((token) => token.name === `${size.name}--line-height`),
			).toBe(true);
			expect(
				tokens.some((token) => token.name === `${size.name}--letter-spacing`),
			).toBe(true);
		}
	});
	it("provides both density mappings for every spacing role", () => {
		const roles = tokens.filter(
			(token) => token.group === "Spacing / Role" && token.selector === ":root",
		);
		for (const role of roles) {
			for (const density of ["comfortable", "compact"]) {
				expect(
					tokens.some(
						(token) =>
							token.name === role.name &&
							token.selector === `[data-density="${density}"]`,
					),
				).toBe(true);
			}
		}
	});
	it("pairs each surface with primary text, secondary text, and a border in every theme", () => {
		for (let level = 0; level < 4; level++) {
			for (const selector of [
				":root",
				'[data-theme="light"]',
				'[data-theme="dark"]',
				'[data-theme="solarized-light"]',
				'[data-theme="solarized-dark"]',
				'[data-theme="dtools"]',
			]) {
				for (const name of [
					`--surface-${level}`,
					`--text-on-surface-${level}`,
					`--text-secondary-on-surface-${level}`,
					`--border-on-surface-${level}`,
				]) {
					expect(
						tokens.some(
							(token) => token.selector === selector && token.name === name,
						),
					).toBe(true);
				}
			}
		}
	});
	it("explicit light restores all default theme roles when nested in dark", () => {
		const defaults = tokens.filter(
			(token) =>
				token.selector === ":root" &&
				[
					"Surfaces / Role",
					"Actions / Role",
					"Controls / Field",
					"Elevation / Role",
					"Tables / Role",
					"Feedback / Role",
					"Color / Intent",
				].includes(token.group),
		);
		for (const token of defaults) {
			expect(
				tokens.find(
					(entry) =>
						entry.selector === '[data-theme="light"]' &&
						entry.name === token.name,
				)?.value,
			).toBe(token.value);
		}
	});
	it("re-establishes the complete theme contract for optional themes", () => {
		const names = tokens
			.filter((token) => token.selector === '[data-theme="light"]')
			.map((token) => token.name)
			.sort();
		for (const theme of ["solarized-light", "solarized-dark", "dtools"]) {
			expect(
				tokens
					.filter((token) => token.selector === `[data-theme="${theme}"]`)
					.map((token) => token.name)
					.sort(),
			).toEqual(names);
		}
	});
	it("keeps the reference Solarized palette in CSS as OKLCH", () => {
		const palette = tokens.filter(
			(token) => token.group === "Solarized / Palette",
		);
		expect(palette).toHaveLength(16);
		for (const token of palette)
			expect(token.value.startsWith("oklch(")).toBe(true);
	});
	it("defines Reading, Page, and Screen constraints in CSS", () => {
		const roles = tokens.filter(
			(token) =>
				token.selector === ":root" && token.group === "Containers / Role",
		);
		expect(roles.map((token) => token.name)).toEqual([
			"--content-reading",
			"--content-page",
			"--content-screen",
		]);
		expect(
			roles.find((token) => token.name === "--content-screen")?.value,
		).toBe("none");
	});
	it("maps every panel treatment to documented semantic tokens", () => {
		for (const [attribute, values, names] of [
			[
				"data-edge",
				["none", "subtle", "strong"],
				["--panel-edge-width", "--panel-edge-color"],
			],
			[
				"data-corner",
				["square", "small", "rounded", "soft"],
				["--panel-radius"],
			],
			["data-elevation", ["flat", "raised", "overlay"], ["--panel-shadow"]],
		] satisfies [string, string[], string[]][]) {
			for (const value of values) {
				for (const name of names) {
					expect(
						tokens.some(
							(token) =>
								token.selector === `[${attribute}="${value}"]` &&
								token.name === name,
						),
					).toBe(true);
				}
			}
		}
	});
	it("re-establishes form spacing aliases in each density context", () => {
		for (const selector of [
			":root",
			'[data-density="comfortable"]',
			'[data-density="compact"]',
		]) {
			for (const name of ["--form-field-gap", "--form-section-gap"]) {
				expect(
					tokens.some(
						(token) => token.selector === selector && token.name === name,
					),
				).toBe(true);
			}
		}
	});
	it("re-establishes hierarchy spacing roles in each density context", () => {
		for (const selector of [
			":root",
			'[data-density="comfortable"]',
			'[data-density="compact"]',
		]) {
			for (const name of [
				"--hierarchy-group-gap",
				"--hierarchy-section-gap",
				"--hierarchy-item-gap",
			]) {
				expect(
					tokens.some(
						(token) => token.selector === selector && token.name === name,
					),
				).toBe(true);
			}
		}
	});
	it("defines paired semantic color roles and feedback aliases in every theme", () => {
		for (const selector of [
			":root",
			'[data-theme="light"]',
			'[data-theme="dark"]',
			'[data-theme="solarized-light"]',
			'[data-theme="solarized-dark"]',
			'[data-theme="dtools"]',
		]) {
			const scoped = tokens.filter((token) => token.selector === selector);
			expect(
				scoped.filter((token) => token.group === "Color / Intent"),
			).toHaveLength(15);
			for (const role of ["info", "success", "warning", "danger", "neutral"]) {
				for (const part of ["bg", "fg", "border"]) {
					const name = `--color-${role}-${part}`;
					expect(
						scoped.find((token) => token.name === name)?.value,
					).toBeTruthy();
					if (role === "neutral") continue;
					let tone = role;
					if (role === "danger") tone = "error";
					expect(
						scoped.find((token) => token.name === `--feedback-${tone}-${part}`)
							?.value,
					).toBe(`var(${name})`);
				}
			}
		}
	});
	it("maps feedback intent independently from announcement behavior", () => {
		for (const tone of ["info", "success", "warning", "error"]) {
			for (const name of [
				"--feedback-bg",
				"--feedback-fg",
				"--feedback-border",
				"--feedback-rule-width",
				"--feedback-rule-style",
			]) {
				expect(
					tokens.some(
						(token) =>
							token.selector === `[data-feedback-tone="${tone}"]` &&
							token.name === name,
					),
				).toBe(true);
			}
		}
	});
	it("does not introduce undocumented custom properties in component CSS", () => {
		expect(
			parseTokens([
				{ file: "base.css", css: readFileSync("src/styles/base.css", "utf8") },
				{
					file: "colors.css",
					css: readFileSync("src/styles/colors.css", "utf8"),
				},
				{
					file: "geometry.css",
					css: readFileSync("src/styles/geometry.css", "utf8"),
				},
				{
					file: "forms.css",
					css: readFileSync("src/styles/forms.css", "utf8"),
				},
				{
					file: "tables.css",
					css: readFileSync("src/styles/tables.css", "utf8"),
				},
				{
					file: "screens.css",
					css: readFileSync("src/styles/screens.css", "utf8"),
				},
				{
					file: "hierarchy.css",
					css: readFileSync("src/styles/hierarchy.css", "utf8"),
				},
				{
					file: "selection-controls.css",
					css: readFileSync("src/styles/selection-controls.css", "utf8"),
				},
				{
					file: "selection.css",
					css: readFileSync("src/styles/selection.css", "utf8"),
				},
				{
					file: "navigation.css",
					css: readFileSync("src/styles/navigation.css", "utf8"),
				},
				{
					file: "navigation-specimens.css",
					css: readFileSync("src/styles/navigation-specimens.css", "utf8"),
				},
				{
					file: "accessibility.css",
					css: readFileSync("src/styles/accessibility.css", "utf8"),
				},
				{
					file: "containers.css",
					css: readFileSync("src/styles/containers.css", "utf8"),
				},
				{
					file: "container-specimens.css",
					css: readFileSync("src/styles/container-specimens.css", "utf8"),
				},
				{
					file: "feedback.css",
					css: readFileSync("src/styles/feedback.css", "utf8"),
				},
				{
					file: "controls.css",
					css: readFileSync("src/styles/controls.css", "utf8"),
				},
			]),
		).toEqual([]);
	});
});
