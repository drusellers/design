import {
	type KeyboardEvent,
	type ReactNode,
	useId,
	useRef,
	useState,
} from "react";

export interface ContextAction {
	id: string;
	label: string;
	disabled?: boolean;
	onSelect: () => void;
}

/** A single-level action menu. The visible button is always the keyboard/touch entry. */
export function ContextMenu({
	label,
	actions,
	children,
	rightClick = false,
	disabled = false,
}: {
	label: string;
	actions: readonly ContextAction[];
	children: ReactNode;
	rightClick?: boolean;
	disabled?: boolean;
}) {
	const id = useId();
	const trigger = useRef<HTMLButtonElement>(null);
	const menu = useRef<HTMLDivElement>(null);
	const [expanded, setExpanded] = useState(false);
	function items() {
		return Array.from(
			menu.current?.querySelectorAll<HTMLButtonElement>('[role="menuitem"]') ??
				[],
		);
	}
	function close(restore = false) {
		menu.current?.hidePopover();
		setExpanded(false);
		if (restore) trigger.current?.focus();
	}
	function open(x?: number, y?: number, last = false) {
		const element = menu.current;
		const button = trigger.current;
		if (!element || !button || disabled) return;
		const anchor = button.getBoundingClientRect();
		element.showPopover();
		const bounds = element.getBoundingClientRect();
		element.style.left = `${Math.max(0, Math.min(x ?? anchor.right - bounds.width, window.innerWidth - bounds.width))}px`;
		element.style.top = `${Math.max(0, Math.min(y ?? anchor.bottom, window.innerHeight - bounds.height))}px`;
		setExpanded(true);
		const entries = items();
		let index = 0;
		if (last) index = entries.length - 1;
		entries[index]?.focus();
	}
	function navigate(event: KeyboardEvent<HTMLDivElement>) {
		const entries = items();
		let current = -1;
		if (document.activeElement instanceof HTMLButtonElement)
			current = entries.indexOf(document.activeElement);
		let next = current;
		if (event.key === "Escape") {
			event.preventDefault();
			close(true);
			return;
		}
		if (event.key === "Tab") {
			// Return to the trigger before the browser performs its normal Tab step.
			close(true);
			return;
		}
		if (event.key === "ArrowDown") next = (current + 1) % entries.length;
		else if (event.key === "ArrowUp")
			next = (current + entries.length - 1) % entries.length;
		else if (event.key === "Home") next = 0;
		else if (event.key === "End") next = entries.length - 1;
		else if (
			event.key.length === 1 &&
			!event.ctrlKey &&
			!event.metaKey &&
			event.key !== " "
		) {
			for (let offset = 1; offset <= entries.length; offset++) {
				const index = (current + offset) % entries.length;
				if (
					entries[index].textContent
						?.toLocaleLowerCase()
						.startsWith(event.key.toLocaleLowerCase())
				) {
					next = index;
					break;
				}
			}
		} else return;
		event.preventDefault();
		entries[next]?.focus();
	}
	return (
		// biome-ignore lint/a11y/noStaticElementInteractions: Optional pointer shortcut; the named button exposes the same menu to keyboard and touch.
		<div
			className="context-owner"
			onContextMenu={(event) => {
				if (!rightClick || disabled) return;
				event.preventDefault();
				open(event.clientX, event.clientY);
			}}
		>
			<div className="context-owner-content">{children}</div>
			<button
				type="button"
				className="control-button context-trigger"
				data-variant="secondary"
				ref={trigger}
				id={`${id}-trigger`}
				aria-label={label}
				aria-haspopup="menu"
				aria-expanded={expanded}
				aria-controls={id}
				disabled={disabled}
				onClick={() => {
					if (expanded) close(true);
					else open();
				}}
				onKeyDown={(event) => {
					if (
						event.key === "ArrowDown" ||
						event.key === "ArrowUp" ||
						event.key === "ContextMenu" ||
						(event.shiftKey && event.key === "F10")
					) {
						event.preventDefault();
						open(undefined, undefined, event.key === "ArrowUp");
					}
				}}
			>
				<span aria-hidden="true">⋯</span>
			</button>
			<div
				ref={menu}
				id={id}
				popover="auto"
				role="menu"
				aria-label={label}
				className="context-menu"
				onKeyDown={navigate}
				onToggle={(event) => setExpanded(event.newState === "open")}
				onBlur={(event) => {
					if (!event.currentTarget.contains(event.relatedTarget)) close();
				}}
			>
				{actions.map((action) => (
					<button
						key={action.id}
						type="button"
						role="menuitem"
						tabIndex={-1}
						aria-disabled={action.disabled}
						onClick={() => {
							if (action.disabled) return;
							close(true);
							action.onSelect();
						}}
					>
						{action.label}
					</button>
				))}
			</div>
		</div>
	);
}
