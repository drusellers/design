import {
	type KeyboardEvent,
	type ReactNode,
	useId,
	useRef,
	useState,
} from "react";

export interface TabPanel {
	id: string;
	label: string;
	content: ReactNode;
}

/** Manual activation: arrows move focus; Enter/Space/click select. Panels stay mounted. */
export function InPageTabs({
	label,
	panels,
	disabled = false,
}: {
	label: string;
	panels: readonly [TabPanel, ...TabPanel[]];
	disabled?: boolean;
}) {
	const prefix = useId();
	const [active, setActive] = useState(panels[0].id);
	const [focused, setFocused] = useState(panels[0].id);
	const buttons = useRef(new Map<string, HTMLButtonElement>());
	function move(event: KeyboardEvent<HTMLButtonElement>, index: number) {
		if (event.altKey || event.ctrlKey || event.metaKey) return;
		let next = index;
		if (event.key === "ArrowRight") next = (index + 1) % panels.length;
		else if (event.key === "ArrowLeft")
			next = (index + panels.length - 1) % panels.length;
		else if (event.key === "Home") next = 0;
		else if (event.key === "End") next = panels.length - 1;
		else return;
		event.preventDefault();
		buttons.current.get(panels[next].id)?.focus();
	}
	return (
		<div className="in-page-tabs">
			<p className="navigation-help" id={`${prefix}-instructions`}>
				Left/Right, Home, and End move focus. Enter or Space opens that panel.
				Tab leaves the tab list.
			</p>
			<div
				className="panel-tab-list"
				role="tablist"
				aria-label={label}
				aria-describedby={`${prefix}-instructions`}
				aria-orientation="horizontal"
			>
				{panels.map((panel, index) => {
					let tabIndex = -1;
					if (panel.id === focused) tabIndex = 0;
					return (
						<button
							type="button"
							role="tab"
							disabled={disabled}
							id={`${prefix}-tab-${panel.id}`}
							aria-controls={`${prefix}-panel-${panel.id}`}
							aria-selected={panel.id === active}
							tabIndex={tabIndex}
							key={panel.id}
							ref={(element) => {
								if (element) buttons.current.set(panel.id, element);
								else buttons.current.delete(panel.id);
							}}
							onFocus={() => setFocused(panel.id)}
							onClick={() => {
								setFocused(panel.id);
								setActive(panel.id);
								buttons.current.get(panel.id)?.focus();
							}}
							onKeyDown={(event) => move(event, index)}
						>
							{panel.label}
						</button>
					);
				})}
			</div>
			{panels.map((panel) => (
				<section
					className="tab-panel"
					role="tabpanel"
					id={`${prefix}-panel-${panel.id}`}
					aria-labelledby={`${prefix}-tab-${panel.id}`}
					hidden={panel.id !== active}
					// biome-ignore lint/a11y/noNoninteractiveTabindex: APG tab panels containing text need a keyboard entry point.
					tabIndex={0}
					key={panel.id}
				>
					{panel.content}
				</section>
			))}
		</div>
	);
}
