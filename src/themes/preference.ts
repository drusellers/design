export const themeStorageKey = "design.theme";

export type Theme =
	| "light"
	| "dark"
	| "solarized-light"
	| "solarized-dark"
	| "dtools";
export type ThemePreference = "system" | Theme;

const themes: Theme[] = [
	"light",
	"dark",
	"solarized-light",
	"solarized-dark",
	"dtools",
];

export function parseThemePreference(value: unknown): ThemePreference {
	for (const theme of themes) {
		if (value === theme) return theme;
	}
	return "system";
}

export function resolveTheme(
	preference: ThemePreference,
	dark: boolean,
): Theme {
	if (preference !== "system") return preference;
	if (dark) return "dark";
	return "light";
}

// Runs in the head before first paint and again when the workbench mounts.
// Keep browser storage optional: privacy settings must not prevent rendering.
export function initializeTheme(): ThemePreference {
	let preference: ThemePreference = "system";
	try {
		preference = parseThemePreference(localStorage.getItem(themeStorageKey));
	} catch {
		// Follow the system if storage is unavailable.
	}
	document.documentElement.dataset.theme = resolveTheme(
		preference,
		window.matchMedia("(prefers-color-scheme: dark)").matches,
	);
	return preference;
}

// A stable source string survives different server/client compiler transforms.
// Share the supported choices, but avoid Function.toString(), whose output
// can differ between bundles.
export const themeBootScript = `(() => {
	let value;
	try { value = localStorage.getItem(${JSON.stringify(themeStorageKey)}); } catch {}
	const choices = ${JSON.stringify(themes)};
	let theme = value;
	if (!choices.includes(value)) {
		theme = "light";
		if (matchMedia("(prefers-color-scheme: dark)").matches) theme = "dark";
	}
	document.documentElement.dataset.theme = theme;
})();`;
