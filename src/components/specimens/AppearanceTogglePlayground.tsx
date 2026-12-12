import { useState } from "react";
import { AppearanceToggles } from "../controls/AppearanceToggles";
import { useWorkbench } from "../Workbench";

export function AppearanceTogglePlayground() {
	const { hydrated } = useWorkbench();
	const [dark, setDark] = useState(false);
	const [compact, setCompact] = useState(false);
	let theme = "light";
	if (dark) theme = "dark";
	let density = "comfortable";
	if (compact) density = "compact";
	return (
		<section className="section" aria-labelledby="appearance-toggle-heading">
			<h2 id="appearance-toggle-heading">Icon toggle buttons.</h2>
			<p className="muted reading">
				A sun or moon shows the current mode; rows show the current density.
				Toggle Dark mode or Compact density with Enter or Space. A pressed
				button means that setting is on. Each button keeps a stable accessible
				name and a native hover label. These examples affect only this preview;
				the same controls in the upper right change the workbench.
			</p>
			<div
				className="control-playground"
				data-theme={theme}
				data-density={density}
			>
				<AppearanceToggles
					dark={dark}
					compact={compact}
					onDarkChange={setDark}
					onCompactChange={setCompact}
					disabled={!hydrated}
				/>
				<p>
					Preview: {theme} / {density}
				</p>
				<AppearanceToggles
					dark={dark}
					compact={compact}
					onDarkChange={setDark}
					onCompactChange={setCompact}
					disabled
				/>
				<p className="muted">Disabled controls retain their current state.</p>
			</div>
		</section>
	);
}
