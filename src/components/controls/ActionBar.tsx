import type { ReactNode } from "react";

interface ActionBarProps {
	label: string;
	children: ReactNode;
	align?: "start" | "end";
}

/** Related native actions in normal Tab order, not an ARIA toolbar. */
export function ActionBar({
	label,
	children,
	align = "start",
}: ActionBarProps) {
	return (
		<fieldset className="action-bar" aria-label={label} data-align={align}>
			{children}
		</fieldset>
	);
}
