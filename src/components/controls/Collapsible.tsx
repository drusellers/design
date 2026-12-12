import type { DetailsHTMLAttributes, ReactNode } from "react";

interface CollapsibleProps extends DetailsHTMLAttributes<HTMLDetailsElement> {
	/** Plain text keeps the native disclosure trigger free of nested controls. */
	summary: string;
	children: ReactNode;
}

/** A native disclosure. Children stay mounted while the browser hides the body. */
export function Collapsible({
	summary,
	children,
	className = "",
	...props
}: CollapsibleProps) {
	return (
		<details {...props} className={`control-collapsible ${className}`}>
			<summary className="control-collapsible-trigger">
				<span>{summary}</span>
				<svg
					className="control-collapsible-icon"
					width="16"
					height="16"
					viewBox="0 0 16 16"
					fill="none"
					aria-hidden="true"
					focusable="false"
				>
					<path
						d="m6 3 5 5-5 5"
						stroke="currentColor"
						strokeWidth="2"
						strokeLinecap="round"
						strokeLinejoin="round"
					/>
				</svg>
			</summary>
			<div className="control-collapsible-content">{children}</div>
		</details>
	);
}
