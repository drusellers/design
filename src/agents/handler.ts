import { z } from "zod";
import type { TokenDeclaration } from "../tokens/types";
import {
	agentPages,
	llmsText,
	pageLinks,
	searchPages,
	siteOrigin,
} from "./content";
import { markdownHref } from "./discovery";
import { htmlToMarkdown, prefersMarkdown } from "./markdown";

const SearchQuery = z.string().trim().min(1).max(200);
const discoveryPaths = new Set([
	"/llms.txt",
	"/llm.txt",
	"/robots.txt",
	"/sitemap.xml",
	"/tokens.json",
	"/.well-known/search",
]);

function response(body: string, type: string, status = 200): Response {
	return new Response(body, {
		status,
		headers: {
			"Content-Type": `${type}; charset=utf-8`,
			"X-Content-Type-Options": "nosniff",
		},
	});
}

function discoveryResponse(
	url: URL,
	tokens: TokenDeclaration[],
): Response | undefined {
	switch (url.pathname) {
		case "/llms.txt":
		case "/llm.txt":
			return response(llmsText(), "text/plain");
		case "/tokens.json":
			return response(
				JSON.stringify({
					description:
						"Authored CSS declarations, not computed values. Preserve context and aliases.",
					declarations: tokens,
				}),
				"application/json",
			);
		case "/sitemap.xml":
			return response(
				`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${agentPages.map((page) => `<url><loc>${siteOrigin}${page.path}</loc></url>`).join("\n")}\n</urlset>\n`,
				"application/xml",
			);
		case "/robots.txt":
			return response(
				`User-agent: *
Allow: /
Content-Signal: search=yes, ai-input=yes, ai-train=no

User-agent: OAI-SearchBot
User-agent: Claude-SearchBot
User-agent: PerplexityBot
User-agent: ChatGPT-User
User-agent: Claude-User
Allow: /

User-agent: GPTBot
User-agent: ClaudeBot
User-agent: Google-Extended
Disallow: /

Sitemap: ${siteOrigin}/sitemap.xml
`,
				"text/plain",
			);
		case "/.well-known/search": {
			const parsed = SearchQuery.safeParse(url.searchParams.get("q"));
			if (!parsed.success)
				return response(
					"Provide a nonempty q query of at most 200 characters.\n",
					"text/markdown",
					400,
				);
			const pages = searchPages(parsed.data);
			// JSON quoting plus escaping prevents a query from injecting Markdown structure.
			const query = JSON.stringify(parsed.data).replace(
				/[\\`*_{}[\]<>#]/g,
				"\\$&",
			);
			let results =
				"No matching pages. Try typography, density, forms, navigation or accessibility.";
			if (pages.length > 0) results = pageLinks(pages);
			const result = response(
				`# Search results for: ${query}\n\nSearch covers page titles and summaries, not full page text or token declarations. Fetch results with Accept: text/markdown.\n\n${results}\n`,
				"text/markdown",
			);
			result.headers.set("Accept-Query", "q");
			return result;
		}
	}
}

export async function handleAgentRequest(
	request: Request,
	render: (request: Request) => Response | Promise<Response>,
	tokens: TokenDeclaration[],
): Promise<Response> {
	const url = new URL(request.url);
	const read = request.method === "GET" || request.method === "HEAD";
	const markdownRequested =
		url.searchParams.get("format") === "markdown" ||
		prefersMarkdown(request.headers.get("Accept"));
	if (discoveryPaths.has(url.pathname) && !read) {
		const result = response("Method not allowed\n", "text/plain", 405);
		result.headers.set("Allow", "GET, HEAD");
		return result;
	}
	let result: Response | undefined;
	if (read) result = discoveryResponse(url, tokens);
	if (!result) {
		let renderRequest = request;
		if (request.method === "HEAD")
			renderRequest = new Request(request, { method: "GET" });
		// Start's SSR handler rejects Accept: text/markdown. Render HTML internally,
		// then negotiate the public representation below; keep URL/query intact.
		if (read && markdownRequested) {
			const renderHeaders = new Headers(renderRequest.headers);
			renderHeaders.set("Accept", "text/html");
			renderRequest = new Request(renderRequest, { headers: renderHeaders });
		}
		const rendered = await render(renderRequest);
		const headers = new Headers(rendered.headers);
		if (read && headers.get("Content-Type")?.includes("text/html")) {
			const vary = headers.get("Vary");
			if (
				!vary
					?.split(",")
					.some((name) => ["accept", "*"].includes(name.trim().toLowerCase()))
			)
				headers.append("Vary", "Accept");
			headers.append(
				"Link",
				`<${markdownHref(url.pathname)}>; rel="alternate"; type="text/markdown", </llms.txt>; rel="service-doc"; type="text/plain", </sitemap.xml>; rel="sitemap"; type="application/xml", </.well-known/search?q={query}>; rel="search"; type="text/markdown"`,
			);
			if (markdownRequested) {
				const markdown = await htmlToMarkdown(await rendered.text(), url);
				for (const name of [
					"Content-Length",
					"Content-Encoding",
					"ETag",
					"Content-MD5",
				])
					headers.delete(name);
				headers.set("Content-Type", "text/markdown; charset=utf-8");
				headers.set("X-Content-Type-Options", "nosniff");
				result = new Response(markdown, {
					status: rendered.status,
					statusText: rendered.statusText,
					headers,
				});
			}
		}
		if (!result)
			result = new Response(rendered.body, {
				status: rendered.status,
				statusText: rendered.statusText,
				headers,
			});
	}
	if (request.method === "HEAD") {
		await result.body?.cancel();
		return new Response(null, {
			status: result.status,
			headers: result.headers,
		});
	}
	return result;
}
