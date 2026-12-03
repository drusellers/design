import type { ReactNode } from "react";

export function PageTabs({
	label,
	items,
	className = "",
}: {
	label: string;
	items: { id: string; link: ReactNode }[];
	className?: string;
}) {
	return (
		<nav className={`page-tabs ${className}`} aria-label={label}>
			{/* biome-ignore lint/a11y/noRedundantRoles: Preserve list semantics in Safari/VoiceOver when list styling is removed. */}
			<ul role="list">
				{items.map((item) => (
					<li key={item.id}>{item.link}</li>
				))}
			</ul>
		</nav>
	);
}
