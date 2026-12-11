import { expect, test } from "@playwright/test";
import { agentPages, siteOrigin } from "../src/agents/content";

test("sitemap, robots and LLM discovery are real machine-readable resources", async ({
	request,
}) => {
	const sitemap = await request.get("/sitemap.xml");
	expect(sitemap.status()).toBe(200);
	expect(sitemap.headers()["content-type"]).toContain("application/xml");
	const xml = await sitemap.text();
	const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
		(match) => match[1],
	);
	expect(urls).toEqual(agentPages.map((page) => `${siteOrigin}${page.path}`));
	const robots = await request.get("/robots.txt");
	expect(robots.status()).toBe(200);
	expect(await robots.text()).toContain(`Sitemap: ${siteOrigin}/sitemap.xml`);
	const llms = await request.get("/llms.txt");
	expect(llms.status()).toBe(200);
	expect(await llms.text()).toContain("Accept: text/markdown");
	const alias = await request.get("/llm.txt");
	expect(await alias.text()).toBe(await llms.text());
	const head = await request.head("/sitemap.xml");
	expect(head.status()).toBe(200);
	expect(await head.text()).toBe("");
});

test("every sitemap destination returns real Markdown without JavaScript", async ({
	request,
}) => {
	for (const page of agentPages) {
		const result = await request.get(page.path, {
			headers: { Accept: "text/markdown" },
		});
		expect(result.status(), page.path).toBe(200);
		expect(result.headers()["content-type"], page.path).toContain(
			"text/markdown",
		);
		expect(result.headers().vary?.toLowerCase(), page.path).toContain("accept");
		const markdown = await result.text();
		expect(markdown, page.path).toMatch(/^# .+/m);
		expect(markdown, page.path).not.toContain("<script");
		expect(markdown, page.path).not.toContain("Workbench spaces");
	}
});

test("HTML, search, declaration context and error status remain available", async ({
	request,
	page,
}) => {
	const html = await request.get("/");
	expect(html.headers()["content-type"]).toContain("text/html");
	expect(html.headers().link).toContain("/llms.txt");
	await page.goto("/");
	await expect(page.locator('meta[name="agent:endpoint"]')).toHaveAttribute(
		"content",
		`${siteOrigin}/.well-known/search?q={query}`,
	);
	const search = await request.get("/.well-known/search?q=typography");
	expect(search.status()).toBe(200);
	expect(search.headers()["content-type"]).toContain("text/markdown");
	expect(search.headers()["accept-query"]).toBe("q");
	expect(await search.text()).toContain(`${siteOrigin}/tokens/typography`);
	const tokens = await request.get("/tokens.json");
	expect(tokens.status()).toBe(200);
	const catalog = await tokens.json();
	expect(catalog.declarations.length).toBeGreaterThan(100);
	expect(catalog.declarations[0]).toHaveProperty("source.file");
	expect(catalog.declarations[0]).toHaveProperty("selector");
	expect(catalog.declarations[0]).toHaveProperty("atRules");
	const missing = await request.get("/not-a-real-lesson", {
		headers: { Accept: "text/markdown" },
	});
	expect(missing.status()).toBe(404);
	const head = await request.head("/controls", {
		headers: { Accept: "text/markdown" },
	});
	expect(head.status()).toBe(200);
	expect(head.headers()["content-type"]).toContain("text/markdown");
	expect(await head.text()).toBe("");
});
