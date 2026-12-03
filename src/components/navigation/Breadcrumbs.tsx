import type { ReactNode } from "react";

export interface BreadcrumbAncestor {
	id: string;
	link: ReactNode;
}

/** Callers supply real, typed links. The current location is text, not another stop. */
export function Breadcrumbs({
	ancestors,
	current,
	label = "Breadcrumbs",
}: {
	ancestors: BreadcrumbAncestor[];
	current: string;
	label?: string;
}) {
	return (
		<nav className="breadcrumbs" aria-label={label}>
			{/* biome-ignore lint/a11y/noRedundantRoles: Preserve list semantics in Safari/VoiceOver when list styling is removed. */}
			<ol role="list">
				{ancestors.map((ancestor) => (
					<li key={ancestor.id}>
						{ancestor.link}
						<span className="breadcrumb-separator" aria-hidden="true">
							/
						</span>
					</li>
				))}
				<li>
					<span aria-current="page">{current}</span>
				</li>
			</ol>
		</nav>
	);
}
