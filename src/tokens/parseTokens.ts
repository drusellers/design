import postcss, {
	type Container,
	type Declaration,
	type Document,
} from "postcss";
import valueParser from "postcss-value-parser";
import type { TokenDeclaration, TokenReference } from "./types.ts";

export interface TokenSource {
	file: string;
	css: string;
}

function references(value: string): TokenReference[] {
	const found: TokenReference[] = [];
	valueParser(value).walk((node) => {
		if (node.type !== "function" || node.value.toLowerCase() !== "var") return;
		const name = node.nodes.find((part) => part.type === "word");
		if (name?.type !== "word" || !name.value.startsWith("--")) return;
		found.push({
			name: name.value,
			hasFallback: node.nodes.some(
				(part) => part.type === "div" && part.value === ",",
			),
		});
	});
	return found;
}

function scope(declaration: Declaration) {
	const selectors: string[] = [];
	const atRules: string[] = [];
	let parent: Declaration["parent"] | Document = declaration.parent;
	while (parent) {
		if (parent.type === "rule") selectors.unshift(parent.selector);
		if (parent.type === "atrule") {
			atRules.unshift(`@${parent.name} ${parent.params}`.trim());
		}
		parent = parent.parent;
	}
	return { selector: selectors.join(" "), atRules };
}

/** Extract declarations, not computed values. The browser still owns the cascade. */
export function parseTokens(sources: TokenSource[]): TokenDeclaration[] {
	const declarations: TokenDeclaration[] = [];
	for (const source of sources) {
		const root = postcss.parse(source.css, { from: source.file });
		function visit(container: Container, inheritedGroup: string) {
			let group = inheritedGroup;
			let description = "";
			for (const node of container.nodes ?? []) {
				if (node.type === "comment") {
					const text = node.text.replace(/^\s*\* ?/gm, "").trim();
					if (text.startsWith("@token-group ")) {
						group = text.slice("@token-group ".length).trim();
						description = "";
					} else {
						description = text;
					}
					continue;
				}
				if (node.type === "decl" && node.prop.startsWith("--")) {
					const line = node.source?.start?.line ?? 1;
					const column = node.source?.start?.column ?? 1;
					declarations.push({
						id: `${source.file}:${line}:${column}`,
						name: node.prop,
						value: node.value,
						important: Boolean(node.important),
						group,
						description,
						...scope(node),
						references: references(node.value),
						source: { file: source.file, line, column },
					});
				}
				if (node.type === "rule" || node.type === "atrule") visit(node, group);
				description = "";
			}
		}
		visit(root, "Ungrouped");
	}
	return declarations;
}
