import { useCallback, useEffect, useRef, useState } from "react";
import {
	initializeTheme,
	parseThemePreference,
	resolveTheme,
	type Theme,
	type ThemePreference,
	themeStorageKey,
} from "./preference";

export function useThemePreference() {
	const [preference, setPreference] = useState<ThemePreference>("system");
	const [theme, setTheme] = useState<Theme>();
	const current = useRef<ThemePreference>("system");

	const apply = useCallback((next: ThemePreference) => {
		current.current = next;
		const resolved = resolveTheme(
			next,
			window.matchMedia("(prefers-color-scheme: dark)").matches,
		);
		document.documentElement.dataset.theme = resolved;
		setPreference(next);
		setTheme(resolved);
	}, []);

	useEffect(() => {
		apply(initializeTheme());
		const media = window.matchMedia("(prefers-color-scheme: dark)");
		function update() {
			apply(current.current);
		}
		function storageChanged(event: StorageEvent) {
			if (event.storageArea !== localStorage) return;
			if (event.key !== themeStorageKey && event.key !== null) return;
			apply(parseThemePreference(event.newValue));
		}
		media.addEventListener("change", update);
		window.addEventListener("storage", storageChanged);
		return () => {
			media.removeEventListener("change", update);
			window.removeEventListener("storage", storageChanged);
		};
	}, [apply]);

	function choosePreference(value: string) {
		const next = parseThemePreference(value);
		apply(next);
		try {
			localStorage.setItem(themeStorageKey, next);
		} catch {
			// The choice still works for this visit when persistence is blocked.
		}
	}

	return { preference, theme, choosePreference };
}
