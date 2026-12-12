import { IconToggleButton } from "./IconToggleButton";

interface AppearanceTogglesProps {
	dark: boolean;
	compact: boolean;
	onDarkChange: (dark: boolean) => void;
	onCompactChange: (compact: boolean) => void;
	disabled?: boolean;
}

export function AppearanceToggles({
	dark,
	compact,
	onDarkChange,
	onCompactChange,
	disabled = false,
}: AppearanceTogglesProps) {
	let themeIcon = (
		<svg
			aria-hidden="true"
			focusable="false"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
		>
			<circle cx="12" cy="12" r="4" />
			<path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
		</svg>
	);
	if (dark) {
		themeIcon = (
			<svg
				aria-hidden="true"
				focusable="false"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				strokeWidth="2"
			>
				<path d="M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z" />
			</svg>
		);
	}
	let rows = <path d="M4 5h16M4 12h16M4 19h16" />;
	if (compact) rows = <path d="M4 8h16M4 12h16M4 16h16" />;
	return (
		<fieldset className="appearance-toggles" aria-label="Appearance shortcuts">
			<IconToggleButton
				label="Dark mode"
				pressed={dark}
				onPressedChange={onDarkChange}
				icon={themeIcon}
				disabled={disabled}
			/>
			<IconToggleButton
				label="Compact density"
				pressed={compact}
				onPressedChange={onCompactChange}
				icon={
					<svg
						aria-hidden="true"
						focusable="false"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="2"
					>
						{rows}
					</svg>
				}
				disabled={disabled}
			/>
		</fieldset>
	);
}
