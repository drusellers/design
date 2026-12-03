import type { TokenDeclaration, TokenIssue } from "./types.ts";

/** Static diagnostics, not a claim that an alias exists in every possible scope. */
export function validateTokens(declarations: TokenDeclaration[]): TokenIssue[] {
	const issues: TokenIssue[] = [];
	const names = new Set(declarations.map((token) => token.name));
	const scopes = new Set<string>();
	for (const token of declarations) {
		const key = JSON.stringify([token.name, token.selector, token.atRules]);
		if (scopes.has(key)) {
			issues.push({
				kind: "duplicate-declaration",
				declarationId: token.id,
				message: `Duplicate ${token.name} in ${token.selector} (${token.atRules.join(" / ")}).`,
			});
		}
		scopes.add(key);
		for (const reference of token.references) {
			if (!names.has(reference.name) && !reference.hasFallback) {
				issues.push({
					kind: "unresolved-reference",
					declarationId: token.id,
					message: `${token.name} references undefined ${reference.name}.`,
				});
			}
		}
	}
	return issues;
}
