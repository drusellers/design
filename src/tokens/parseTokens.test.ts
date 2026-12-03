import { describe, expect, it } from "vitest";
import { formatDeclaration } from "./formatDeclaration";
import { parseTokens } from "./parseTokens";

function parse(css: string) {
	return parseTokens([{ file: "tokens.css", css }]);
}

describe("parseTokens", () => {
	it("extracts only custom properties and preserves authored values", () => {
		const tokens = parse(
			':root { color: red; --step: calc(1rem + 2px); --font: "A font", sans-serif; }',
		);
		expect(tokens.map(({ name, value }) => [name, value])).toEqual([
			["--step", "calc(1rem + 2px)"],
			["--font", '"A font", sans-serif'],
		]);
	});

	it("attaches groups and a description only to the next declaration", () => {
		const tokens = parse(`:root {
      /* @token-group Spacing / Role */
      /** Interior spacing. */
      --panel: 1rem;
      --gap: 2rem;
    }`);
		expect(tokens[0]).toMatchObject({
			group: "Spacing / Role",
			description: "Interior spacing.",
		});
		expect(tokens[1]).toMatchObject({
			group: "Spacing / Role",
			description: "",
		});
	});

	it("cleans multiline documentation comments", () => {
		const [token] = parse(`:root {
      /**
       * A readable measure.
       * Not a fixed width.
       */
      --reading: 42rem;
    }`);
		expect(token.description).toBe("A readable measure.\nNot a fixed width.");
	});

	it("preserves separate defaults and scoped overrides with enclosing rules", () => {
		const tokens = parse(`@layer tokens {
      :root { --gap: 1rem; }
    }
    @layer contexts {
      @media (width > 40rem) {
        @supports (display: grid) {
          [data-density="compact"] { --gap: 0.5rem; }
        }
      }
    }`);
		expect(tokens).toHaveLength(2);
		expect(tokens[0]).toMatchObject({
			selector: ":root",
			atRules: ["@layer tokens"],
		});
		expect(tokens[1]).toMatchObject({
			selector: '[data-density="compact"]',
			atRules: [
				"@layer contexts",
				"@media (width > 40rem)",
				"@supports (display: grid)",
			],
			value: "0.5rem",
		});
	});

	it("tracks aliases, nested fallbacks, and calc references", () => {
		const [token] = parse(
			":root { --gap: calc(var(--space, var(--fallback, 1rem)) * var(--ratio)); }",
		);
		expect(token.references).toEqual([
			{ name: "--space", hasFallback: true },
			{ name: "--fallback", hasFallback: true },
			{ name: "--ratio", hasFallback: false },
		]);
	});

	it("does not treat string contents as references", () => {
		expect(
			parse(':root { --label: "var(--not-a-reference)"; }')[0].references,
		).toEqual([]);
	});

	it("preserves !important separately and serializes a complete declaration", () => {
		const [token] = parse(":root { --gap: var(--space) !important; }");
		expect(token).toMatchObject({ value: "var(--space)", important: true });
		expect(formatDeclaration(token)).toBe("--gap: var(--space) !important;");
	});

	it("records source locations and unique declaration identities", () => {
		const [token] = parse(":root {\n  --gap: 1rem;\n}");
		expect(token.source).toEqual({ file: "tokens.css", line: 2, column: 3 });
		expect(token.id).toBe("tokens.css:2:3");
		const more = parseTokens([
			{ file: "a.css", css: ":root { --x: 1; }" },
			{ file: "b.css", css: ":root { --y: 2; }" },
		]);
		expect(new Set(more.map((entry) => entry.id)).size).toBe(2);
	});

	it("does not leak groups from sibling scopes", () => {
		const tokens = parse(
			":root { /* @token-group Spacing */ --a: 1; } .dark { --a: 2; }",
		);
		expect(tokens.map((token) => token.group)).toEqual([
			"Spacing",
			"Ungrouped",
		]);
	});

	it("returns an empty collection for styles without custom properties", () => {
		expect(parse("body { color: red; }")).toEqual([]);
	});

	it("rejects malformed CSS", () => {
		expect(() => parse(":root { --gap: 1rem;")).toThrow();
	});
});
