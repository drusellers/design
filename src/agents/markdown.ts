import type { Element, Root, RootContent } from "hast";
import rehypeParse from "rehype-parse";
import rehypeRemark from "rehype-remark";
import remarkGfm from "remark-gfm";
import remarkStringify from "remark-stringify";
import { unified } from "unified";
import { searchInstructions, siteOrigin } from "./discovery";

/** Require an explicit Markdown preference; wildcards keep the browser default. */
export function prefersMarkdown(accept: string | null): boolean {
	if (!accept) return false;
	const ranges = accept.split(",").map((range) => {
		const [rawType = "", ...parameters] = range.trim().split(";");
		let quality = 1;
		for (const parameter of parameters) {
			const [name, value] = parameter.trim().split("=");
			if (name?.toLowerCase() !== "q") continue;
			quality = Number(value);
			if (!Number.isFinite(quality) || quality < 0 || quality > 1) quality = 0;
		}
		return { type: rawType.trim().toLowerCase(), quality };
	});
	const markdown = ranges.find((range) => range.type === "text/markdown");
	if (!markdown || markdown.quality === 0) return false;
	const html = ranges.find((range) => range.type === "text/html");
	if (html) return markdown.quality > html.quality;
	const fallback =
		ranges.find((range) => range.type === "text/*") ??
		ranges.find((range) => range.type === "*/*");
	if (fallback) return markdown.quality >= fallback.quality;
	return true;
}

function findMain(node: Root | Element): Element | undefined {
	for (const child of node.children) {
		if (child.type !== "element") continue;
		if (child.tagName === "main") return child;
		const main = findMain(child);
		if (main) return main;
	}
}

function clean(node: Root | Element, url: URL): void {
	const children: RootContent[] = [];
	for (const child of node.children) {
		if (child.type === "comment") continue;
		if (child.type === "element") {
			if (["script", "style", "template", "svg"].includes(child.tagName))
				continue;
			if (child.properties.hidden || child.properties.ariaHidden === "true")
				continue;
			for (const property of ["href", "src"]) {
				const value = child.properties[property];
				if (typeof value !== "string") continue;
				try {
					const resolved = new URL(value, url);
					if (
						!["http:", "https:", "mailto:", "tel:"].includes(resolved.protocol)
					) {
						delete child.properties[property];
						continue;
					}
					child.properties[property] = resolved.href;
				} catch {
					delete child.properties[property];
				}
			}
			clean(child, url);
		}
		children.push(child);
	}
	node.children = children;
}

export async function htmlToMarkdown(html: string, url: URL): Promise<string> {
	const processor = unified().use(rehypeParse);
	const tree = processor.parse(html);
	const main = findMain(tree);
	const content: Root = { type: "root", children: [] };
	if (main) content.children = main.children;
	else content.children = tree.children;
	clean(content, url);
	const converter = unified()
		.use(rehypeRemark)
		.use(remarkGfm)
		.use(remarkStringify, { bullet: "-", fences: true });
	const result = await converter.run(content);
	return `---
agent:
  endpoint: "${siteOrigin}/.well-known/search?q={query}"
  method: "GET"
  instructions: ${JSON.stringify(searchInstructions)}
  documentation: "${siteOrigin}/llms.txt"
---

Source: ${url.href}

${converter.stringify(result)}`;
}
