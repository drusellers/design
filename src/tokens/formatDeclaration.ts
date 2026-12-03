import type { TokenDeclaration } from "./types";

export function formatDeclaration(token: TokenDeclaration): string {
	let priority = "";
	if (token.important) priority = " !important";
	return `${token.name}: ${token.value}${priority};`;
}
