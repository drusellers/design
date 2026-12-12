import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeading } from "../components/PageHeading";
import { AppearanceTogglePlayground } from "../components/specimens/AppearanceTogglePlayground";
import { ControlMatrix } from "../components/specimens/ControlMatrix";
import { ControlPlayground } from "../components/specimens/ControlPlayground";
export const Route = createFileRoute("/controls")({
	head: () => ({ meta: [{ title: "Buttons & fields — Design" }] }),
	component: Controls,
});
function Controls() {
	return (
		<>
			<PageHeading number="01" category="Components" title="Buttons & fields">
				Buttons perform actions. Links navigate. A link can look like a button
				without becoming one. Text inputs collect editable information.
			</PageHeading>
			<ControlMatrix />
			<AppearanceTogglePlayground />
			<section className="section" aria-labelledby="control-live-heading">
				<h2 id="control-live-heading">Try the real thing.</h2>
				<p className="muted reading">
					Tab through the controls. Activate buttons with Enter or Space; follow
					links with Enter. Clear the name and save to see an associated error.
					A valid save simulates an 800ms delay—no network request or persistent
					storage. The Theme selector changes the light/dark pair below. dtools
					has no light variant, so it is compared with neutral light.
				</p>
				<div className="control-playgrounds">
					<ControlPlayground mode="light" />
					<ControlPlayground mode="dark" />
				</div>
			</section>
			<p>
				<Link to="/tokens/controls">Control principles →</Link>
			</p>
		</>
	);
}
