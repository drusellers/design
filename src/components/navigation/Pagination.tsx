import { Fragment, type ReactNode } from "react";

interface PageLinkProps {
	children: ReactNode;
	className: string;
	"data-variant": "primary" | "secondary";
	"aria-label": string;
	"aria-current"?: "page";
}

interface PaginationProps {
	label: string;
	summary: string;
	/** One-based, already validated against pageCount. */
	page: number;
	pageCount: number;
	renderLink: (page: number, props: PageLinkProps) => ReactNode;
}

function visiblePages(page: number, pageCount: number) {
	const pages = [];
	const start = Math.max(2, Math.min(page - 1, pageCount - 3));
	const end = Math.min(pageCount - 1, start + 2);
	pages.push(1);
	for (let number = start; number <= end; number++) pages.push(number);
	pages.push(pageCount);
	return pages;
}

export function Pagination({
	label,
	summary,
	page,
	pageCount,
	renderLink,
}: PaginationProps) {
	function pageLink(number: number) {
		let variant: PageLinkProps["data-variant"] = "secondary";
		let current: PageLinkProps["aria-current"];
		if (number === page) {
			variant = "primary";
			current = "page";
		}
		return renderLink(number, {
			children: number,
			className: "control-button",
			"data-variant": variant,
			"aria-label": `Page ${number}`,
			"aria-current": current,
		});
	}

	function step(offset: -1 | 1) {
		const destination = page + offset;
		let name = "Next page";
		let path = "m6 3 5 5-5 5";
		if (offset === -1) {
			name = "Previous page";
			path = "m10 3-5 5 5 5";
		}

		const chevron = (
			<svg
				width="16"
				height="16"
				viewBox="0 0 16 16"
				fill="none"
				aria-hidden="true"
				focusable="false"
			>
				<path
					d={path}
					stroke="currentColor"
					strokeWidth="2"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
			</svg>
		);

		if (destination < 1 || destination > pageCount)
			return (
				<span
					className="control-button control-unavailable"
					aria-disabled="true"
				>
					{chevron}
					<span className="sr-only">{name}</span>
				</span>
			);

		return renderLink(destination, {
			children: chevron,
			className: "control-button",
			"data-variant": "secondary",
			"aria-label": name,
		});
	}

	return (
		<div className="pagination">
			<p className="pagination-summary">{summary}</p>
			{pageCount > 1 && (
				<nav aria-label={label}>
					<ul>
						<li>{step(-1)}</li>
						{visiblePages(page, pageCount).map((number, index, pages) => {
							const skipped = number - (pages[index - 1] ?? number) - 1;
							return (
								<Fragment key={number}>
									{skipped === 1 && (
										<li className="pagination-page">{pageLink(number - 1)}</li>
									)}
									{skipped > 1 && <li aria-hidden="true">…</li>}
									<li className="pagination-page">{pageLink(number)}</li>
								</Fragment>
							);
						})}
						<li>{step(1)}</li>
					</ul>
				</nav>
			)}
		</div>
	);
}
