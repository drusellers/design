import type { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	variant?: "primary" | "secondary";
	busy?: boolean;
	busyLabel?: string;
}

/** A native action button. Navigation remains an anchor, regardless of appearance. */
export function Button({
	variant = "primary",
	busy = false,
	busyLabel = "Working…",
	disabled,
	type = "button",
	className = "",
	children,
	...props
}: ButtonProps) {
	let content = children;
	if (busy) content = busyLabel;
	return (
		<button
			{...props}
			type={type}
			className={`control-button ${className}`}
			data-variant={variant}
			aria-busy={busy}
			disabled={disabled || busy}
		>
			{content}
		</button>
	);
}
