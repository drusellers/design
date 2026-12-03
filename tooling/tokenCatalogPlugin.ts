import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import type { Plugin } from "vite";
import { parseTokens } from "../src/tokens/parseTokens.ts";
import { tokenFiles } from "../src/tokens/tokenFiles.ts";
import { validateTokens } from "../src/tokens/validateTokens.ts";

const virtualId = "virtual:token-catalog";
const resolvedId = `\0${virtualId}`;

/** Parse at build/dev time: neither PostCSS nor node:fs ships to the browser. */
export function tokenCatalogPlugin(): Plugin {
	let root = "";
	let absoluteFiles: string[] = [];
	return {
		name: "css-token-catalog",
		configResolved(config) {
			root = config.root;
			absoluteFiles = tokenFiles.map((file) => resolve(root, file));
		},
		resolveId(id) {
			if (id === virtualId) return resolvedId;
		},
		load(id) {
			if (id !== resolvedId) return;
			for (const file of absoluteFiles) this.addWatchFile(file);
			const tokens = parseTokens(
				tokenFiles.map((file) => ({
					file,
					css: readFileSync(resolve(root, file), "utf8"),
				})),
			);
			const issues = validateTokens(tokens);
			if (issues.length) {
				this.error(issues.map((issue) => issue.message).join("\n"));
			}
			return `export default ${JSON.stringify(tokens)};`;
		},
		handleHotUpdate(context) {
			if (!absoluteFiles.includes(context.file)) return;
			// Both the document and catalog must see updated CSS, including removed tokens.
			for (const graph of Object.values(context.server.environments)) {
				const module = graph.moduleGraph.getModuleById(resolvedId);
				if (module) graph.moduleGraph.invalidateModule(module);
			}
			context.server.ws.send({ type: "full-reload" });
			return [];
		},
	};
}
