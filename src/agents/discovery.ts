export const siteOrigin = "https://design.drusellers.com";
export function markdownHref(pathname: string): string {
	let path = pathname.replace(/\/+$/, "");
	if (!path) path = "/";
	return `${path}?format=markdown`;
}

export const searchInstructions =
	"Search page titles and summaries with keywords. Fetch a result with Accept: text/markdown for the full lesson. Interactive examples require a browser.";
