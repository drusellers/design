import type { ReactNode } from "react";
import { Button } from "./Button";

interface IconToggleButtonProps {
	label: string;
	pressed: boolean;
	onPressedChange: (pressed: boolean) => void;
	icon: ReactNode;
	disabled?: boolean;
}

/** Keep the label stable: aria-pressed communicates the current binary state. */
export function IconToggleButton({
	label,
	pressed,
	onPressedChange,
	icon,
	disabled = false,
}: IconToggleButtonProps) {
	return (
		<Button
			variant="secondary"
			className="control-icon-toggle"
			aria-label={label}
			aria-pressed={pressed}
			title={label}
			disabled={disabled}
			onClick={() => onPressedChange(!pressed)}
		>
			<span className="control-toggle-icon" aria-hidden="true">
				{icon}
			</span>
		</Button>
	);
}
