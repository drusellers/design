import type { SelectHTMLAttributes } from "react";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {}

/** Theme-matched native picker, with a decorative chevron on legacy browsers. */
export function Select({
	className = "",
	children,
	multiple,
	size,
	...props
}: SelectProps) {
	if (multiple || (size !== undefined && size > 1)) {
		return (
			<select
				{...props}
				multiple={multiple}
				size={size}
				className={`control-select control-select-listbox ${className}`}
			>
				{children}
			</select>
		);
	}
	return (
		<span className="control-select-wrap">
			<select
				{...props}
				multiple={multiple}
				size={size}
				className={`control-select control-simple-select ${className}`}
			>
				{children}
			</select>
			<svg
				className="control-select-icon"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				strokeWidth="2"
				strokeLinecap="round"
				strokeLinejoin="round"
				aria-hidden="true"
				focusable="false"
			>
				<path d="m6 9 6 6 6-6" />
			</svg>
		</span>
	);
}
