import { readdirSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import { projects } from "../tables/projects";
import { agentPages, searchPages, siteOrigin } from "./content";
import { handleAgentRequest } from "./handler";
import { htmlToMarkdown, prefersMarkdown } from "./markdown";

const html = `<html><head><title>Shell</title></head><body><nav>Shell navigation</nav><main><h1>Lesson</h1><p>Real <strong>content</strong>.</p><a href="/tokens">Tokens</a><pre><code class="language-css">--space: 1rem;</code></pre><table><thead><tr><th>Role</th><th>Value</th></tr></thead><tbody><tr><td>Space</td><td>1rem</td></tr></tbody></table><div hidden>Hidden panel</div><span aria-hidden="true">Decoration</span><script>secret()</script></main></body></html>`;
function render() {
	return new Response(html, {
		headers: {
			"Content-Type": "text/html",
			Vary: "Origin",
			ETag: '"html-tag"',
			"X-Existing": "preserved",
		},
	});
}
function request(path: string, init?: RequestInit) {
	return new Request(`${siteOrigin}${path}`, init);
}

describe("agent discovery", () => {
	it("covers every route and project fixture exactly once", () => {
		const paths = readdirSync(new URL("../routes/", import.meta.url))
			.filter(
				(name) =>
					name.endsWith(".tsx") && name !== "__root.tsx" && !name.includes("$"),
			)
			.map((name) =>
				name
					.replace(/\.tsx$/, "")
					.replace(/(^|\.)index$/, "")
					.replaceAll(".", "/"),
			)
			.map((path) => `/${path}`);
		paths.push(...projects.map((project) => `/patterns/tables/${project.id}`));
		expect(agentPages.map((page) => page.path).sort()).toEqual(
			[...new Set(paths)].sort(),
		);
		expect(new Set(agentPages.map((page) => page.path)).size).toBe(
			agentPages.length,
		);
	});

	it("serves canonical sitemap URLs and references them from robots.txt", async () => {
		const fallback = vi.fn(render);
		const sitemap = await handleAgentRequest(
			request("/sitemap.xml"),
			fallback,
			[],
		);
		expect(sitemap.status).toBe(200);
		expect(sitemap.headers.get("Content-Type")).toContain("application/xml");
		const xml = await sitemap.text();
		expect(xml).toContain(
			'xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
		);
		expect(
			[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]),
		).toEqual(agentPages.map((page) => `${siteOrigin}${page.path}`));
		const robots = await handleAgentRequest(
			request("/robots.txt"),
			fallback,
			[],
		);
		expect(await robots.text()).toContain(`Sitemap: ${siteOrigin}/sitemap.xml`);
		expect(fallback).not.toHaveBeenCalled();
	});

	it("supports both llms.txt and the requested llm.txt alias", async () => {
		const canonical = await handleAgentRequest(
			request("/llms.txt"),
			render,
			[],
		);
		const alias = await handleAgentRequest(request("/llm.txt"), render, []);
		expect(await alias.text()).toBe(await canonical.text());
	});

	it("returns ranked summary search and validates queries", async () => {
		expect(searchPages("typography")[0]?.path).toBe("/tokens/typography");
		for (const query of ["", " ", "x".repeat(201)]) {
			const invalid = await handleAgentRequest(
				request(`/.well-known/search?q=${encodeURIComponent(query)}`),
				render,
				[],
			);
			expect(invalid.status).toBe(400);
		}
		const result = await handleAgentRequest(
			request("/.well-known/search?q=typography"),
			render,
			[],
		);
		expect(result.headers.get("Accept-Query")).toBe("q");
		expect(await result.text()).toContain(`${siteOrigin}/tokens/typography`);
		const empty = await handleAgentRequest(
			request("/.well-known/search?q=zzzzzzzzz"),
			render,
			[],
		);
		expect(await empty.text()).toContain("No matching pages");
	});

	it("has bodyless HEAD and rejects writes to discovery resources", async () => {
		for (const path of [
			"/sitemap.xml",
			"/llms.txt",
			"/tokens.json",
			"/.well-known/search?q=forms",
		]) {
			const head = await handleAgentRequest(
				request(path, { method: "HEAD" }),
				render,
				[],
			);
			expect(head.status).toBe(200);
			expect(await head.text()).toBe("");
			const post = await handleAgentRequest(
				request(path, { method: "POST" }),
				render,
				[],
			);
			expect(post.status).toBe(405);
			expect(post.headers.get("Allow")).toBe("GET, HEAD");
		}
	});
});

describe("Markdown negotiation", () => {
	it.each([
		[null, false],
		["*/*", false],
		["text/*", false],
		["text/markdown", true],
		["TEXT/MARKDOWN; charset=utf-8", true],
		["text/markdown;q=0", false],
		["text/markdown;q=bad", false],
		["text/html, text/markdown;q=0.5", false],
		["text/html;q=0.5, text/markdown", true],
		["text/html, text/markdown", false],
		["text/markdown, */*;q=0.5", true],
		["text/markdown;q=0.2, */*", false],
	])("handles Accept %s", (accept, expected) => {
		expect(prefersMarkdown(accept)).toBe(expected);
	});

	it("converts actual main content, preserving headings, code, tables and links", async () => {
		const markdown = await htmlToMarkdown(
			html,
			new URL(`${siteOrigin}/controls`),
		);
		expect(markdown).toContain("# Lesson");
		expect(markdown).toContain("**content**");
		expect(markdown).toContain(`[Tokens](${siteOrigin}/tokens)`);
		expect(markdown).toContain("```css\n--space: 1rem;");
		expect(markdown).toContain("| Role");
		for (const omitted of [
			"Shell navigation",
			"Hidden panel",
			"Decoration",
			"secret()",
			"<script",
		])
			expect(markdown).not.toContain(omitted);
	});

	it("serves explicit Markdown links without special headers and keeps HEAD bodyless", async () => {
		for (const method of ["GET", "HEAD"]) {
			const result = await handleAgentRequest(
				request("/controls?format=markdown", {
					method,
					headers: { Accept: "text/html" },
				}),
				render,
				[],
			);
			expect(result.headers.get("Content-Type")).toContain("text/markdown");
			expect(result.headers.get("Link")).toContain(
				'</controls?format=markdown>; rel="alternate"; type="text/markdown"',
			);
			const body = await result.text();
			if (method === "HEAD") expect(body).toBe("");
			else expect(body).toContain("# Lesson");
		}
	});

	it("varies HTML and Markdown, preserves statuses and removes stale entity headers", async () => {
		const browser = await handleAgentRequest(request("/controls"), render, []);
		expect(browser.headers.get("Content-Type")).toContain("text/html");
		expect(browser.headers.get("Vary")).toBe("Origin, Accept");
		expect(browser.headers.get("Link")).toContain("/sitemap.xml");
		const agent = await handleAgentRequest(
			request("/controls", { headers: { Accept: "text/markdown" } }),
			render,
			[],
		);
		expect(agent.headers.get("Content-Type")).toContain("text/markdown");
		expect(agent.headers.get("ETag")).toBeNull();
		expect(agent.headers.get("X-Existing")).toBe("preserved");
		const missing = await handleAgentRequest(
			request("/missing", { headers: { Accept: "text/markdown" } }),
			() =>
				new Response(html, {
					status: 404,
					headers: { "Content-Type": "text/html" },
				}),
			[],
		);
		expect(missing.status).toBe(404);
		const redirect = await handleAgentRequest(
			request("/redirect", { headers: { Accept: "text/markdown" } }),
			() =>
				new Response(null, { status: 302, headers: { Location: "/controls" } }),
			[],
		);
		expect(redirect.status).toBe(302);
		expect(redirect.headers.get("Location")).toBe("/controls");
	});
});
