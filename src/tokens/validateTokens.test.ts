import { describe, expect, it } from "vitest";
import { parseTokens } from "./parseTokens";
import { validateTokens } from "./validateTokens";

function validate(css: string) {
	return validateTokens(parseTokens([{ file: "tokens.css", css }]));
}

describe("validateTokens", () => {
	it("accepts references to owned primitives", () => {
		expect(validate(":root { --step: 1rem; --gap: var(--step); }")).toEqual([]);
	});
	it("reports references missing from the owned set", () => {
		expect(validate(":root { --gap: var(--missing); }")).toMatchObject([
			{
				kind: "unresolved-reference",
				message: "--gap references undefined --missing.",
			},
		]);
	});
	it("allows external variables with explicit fallbacks, including empty fallbacks", () => {
		expect(
			validate(
				":root { --gap: var(--external, 1rem); --label: var(--other,); }",
			),
		).toEqual([]);
	});
	it("does not confuse contextual overrides with duplicate declarations", () => {
		expect(
			validate(
				':root { --gap: 1rem; } [data-density="compact"] { --gap: 0.5rem; }',
			),
		).toEqual([]);
	});
	it("does not merge distinct media contexts or layers", () => {
		expect(
			validate(
				"@layer a { :root { --gap: 1rem; } } @layer b { :root { --gap: 2rem; } } @media (width > 40rem) { :root { --gap: 3rem; } }",
			),
		).toEqual([]);
	});
	it("reports accidental duplicates in the same scope, including across files", () => {
		const tokens = parseTokens([
			{ file: "a.css", css: ":root { --gap: 1rem; }" },
			{ file: "b.css", css: ":root { --gap: 2rem; }" },
		]);
		expect(validateTokens(tokens)).toMatchObject([
			{ kind: "duplicate-declaration", declarationId: "b.css:1:9" },
		]);
	});
});
