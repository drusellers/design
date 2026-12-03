import { Link, useHydrated, useRouterState } from "@tanstack/react-router";
import {
	createContext,
	type ReactNode,
	useContext,
	useEffect,
	useRef,
	useState,
} from "react";
import { useThemePreference } from "../themes/useThemePreference";
import { Select } from "./controls/Select";
import {
	isComponentLab,
	SpaceNavigation,
	WorkbenchNavigation,
} from "./WorkbenchNavigation";

const Context = createContext({
	theme: "light",
	density: "comfortable",
	hydrated: false,
});
export function useWorkbench() {
	return useContext(Context);
}

export function Workbench({ children }: { children: ReactNode }) {
	const hydrated = useHydrated();
	const pathname = useRouterState({
		select: (state) =>
			state.resolvedLocation?.pathname ?? state.location.pathname,
	});
	const lab = isComponentLab(pathname);
	const previousPathname = useRef(pathname);
	const main = useRef<HTMLElement>(null);
	useEffect(() => {
		if (previousPathname.current !== pathname) {
			main.current?.focus({ preventScroll: true });
			previousPathname.current = pathname;
		}
	}, [pathname]);
	const { preference, theme, choosePreference } = useThemePreference();
	const [density, setDensity] = useState("comfortable");
	return (
		<Context value={{ theme: theme ?? "light", density, hydrated }}>
			<div className="workbench" data-theme={theme} data-density={density}>
				<a className="skip-link" href="#content">
					Skip to content
				</a>
				<header className="site-header">
					<Link className="wordmark" to="/">
						D / Design
					</Link>
					<SpaceNavigation lab={lab} />
					<div className="context-controls">
						<label htmlFor="workbench-theme">
							Theme
							<Select
								id="workbench-theme"
								value={preference}
								disabled={!hydrated}
								onChange={(event) => choosePreference(event.target.value)}
							>
								<option value="system">System</option>
								<option value="light">Light</option>
								<option value="dark">Dark</option>
								<option value="solarized-light">Solarized light</option>
								<option value="solarized-dark">Solarized dark</option>
								<option value="dtools">dtools</option>
							</Select>
						</label>
						<label htmlFor="workbench-density">
							Density
							<Select
								id="workbench-density"
								value={density}
								disabled={!hydrated}
								onChange={(event) => setDensity(event.target.value)}
							>
								<option value="comfortable">Comfortable</option>
								<option value="compact">Compact</option>
							</Select>
						</label>
					</div>
				</header>
				<div className="site-layout">
					<WorkbenchNavigation lab={lab} />
					<main id="content" tabIndex={-1} ref={main}>
						{children}
					</main>
				</div>
				<footer className="site-footer muted">
					<span>Personal design notes / v0.1</span>
					<span>System fonts. Token-driven themes. Intentional structure.</span>
				</footer>
			</div>
		</Context>
	);
}
