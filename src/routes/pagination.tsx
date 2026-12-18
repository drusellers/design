import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { z } from "zod";
import { Pagination } from "../components/navigation/Pagination";
import { PageHeading } from "../components/PageHeading";

const entries = [
	"Kickoff notes",
	"Research plan",
	"Interview guide",
	"Interview findings",
	"Workshop brief",
	"Workshop decisions",
	"Early sketches",
	"Prototype walkthrough",
	"Usability test plan",
	"Usability findings",
	"Accessibility review",
	"Content inventory",
	"Implementation notes",
	"Release checklist",
	"Launch retrospective",
	"Follow-up questions",
];
const pageSize = 2;
const pageCount = Math.ceil(entries.length / pageSize);

export const Route = createFileRoute("/pagination")({
	validateSearch: z.object({
		page: z.number().int().min(1).max(pageCount).catch(1),
	}),
	head: () => ({ meta: [{ title: "Pagination — Design" }] }),
	component: PaginationLab,
});

function PaginationLab() {
	const { page } = Route.useSearch();
	const resultsHeading = useRef<HTMLHeadingElement>(null);
	const requestedPage = useRef<number | null>(null);
	const start = (page - 1) * pageSize;
	const end = Math.min(start + pageSize, entries.length);
	useEffect(() => {
		if (requestedPage.current === page) resultsHeading.current?.focus();
		requestedPage.current = null;
	}, [page]);

	return (
		<>
			<PageHeading number="09" category="Components" title="Pagination">
				Break a long list into shareable pages. Show where people are, how much
				they're seeing, and which directions are available.
			</PageHeading>
			<section className="section" aria-labelledby="archive-heading">
				<h2 id="archive-heading" tabIndex={-1} ref={resultsHeading}>
					Archive entries: page {page} of {pageCount}
				</h2>
				<ol start={start + 1}>
					{entries.slice(start, end).map((entry) => (
						<li key={entry}>{entry}</li>
					))}
				</ol>
				<Pagination
					label="Archive pages"
					summary={`Showing ${start + 1} to ${end} of ${entries.length} results`}
					page={page}
					pageCount={pageCount}
					renderLink={(destination, props) => (
						<Link
							{...props}
							to="/pagination"
							search={{ page: destination }}
							resetScroll={false}
							activeProps={{ "aria-current": props["aria-current"] }}
							inactiveProps={{ "aria-current": props["aria-current"] }}
							onClick={(event) => {
								if (
									destination !== page &&
									event.button === 0 &&
									!event.defaultPrevented &&
									!event.altKey &&
									!event.ctrlKey &&
									!event.metaKey &&
									!event.shiftKey
								)
									requestedPage.current = destination;
							}}
						/>
					)}
				/>
			</section>
			<section className="section reading">
				<h2>Give each page a real destination.</h2>
				<p>
					Use links for URL-backed pages so browser history and opening in a new
					tab work normally. Mark the current number, keep the first and last
					numbers visible, and use an ellipsis for skipped pages, not as an
					action. The Previous and Next chevrons have accessible names and are
					not links at the boundaries.
				</p>
				<p>
					After activating a page link here, focus moves to the updated results
					heading. With just one page of results, there is no page navigation to
					show.
				</p>
			</section>
		</>
	);
}
