import type { ReactNode } from "react";

export type PanelIntent = "info" | "success" | "warning" | "danger" | "neutral";

/** Static supporting content. Announcements belong to the surrounding workflow. */
export function InfoPanel({
	intent = "info",
	title,
	children,
}: {
	intent?: PanelIntent;
	title: string;
	children: ReactNode;
}) {
	return (
		<div
			className="info-panel"
			data-panel-intent={intent}
			style={{
				backgroundColor: `var(--color-${intent}-bg)`,
				color: `var(--color-${intent}-fg)`,
				borderColor: `var(--color-${intent}-border)`,
			}}
		>
			<p>
				<strong>{title}</strong>
			</p>
			<div>{children}</div>
		</div>
	);
}
