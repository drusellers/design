import tokens from "virtual:token-catalog";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeading } from "../components/PageHeading";
import {
	GeometryComparison,
	GeometryPlayground,
} from "../components/specimens/GeometrySpecimen";
import stylesheet from "../styles/geometry.css?url";

export const Route = createFileRoute("/tokens/geometry")({
	head: () => ({
		meta: [{ title: "Borders, radius & elevation — Design" }],
		links: [{ rel: "stylesheet", href: stylesheet }],
	}),
	component: Geometry,
});
const radiusNames = new Set([
	"--radius-panel-square",
	"--radius-panel",
	"--radius-panel-rounded",
	"--radius-panel-soft",
	"--radius-badge",
]);
const radiusTokens = [...radiusNames].flatMap((name) =>
	tokens.filter((token) => token.selector === ":root" && token.name === name),
);
const vocabulary = tokens.filter(
	(token) =>
		token.selector === ":root" &&
		(radiusNames.has(token.name) ||
			[
				"--border-width",
				"--border-width-emphasis",
				"--elevation-flat",
				"--elevation-raised",
				"--elevation-overlay",
			].includes(token.name)),
);

function Geometry() {
	return (
		<>
			<PageHeading number="05" title="Structure before decoration.">
				Borders describe boundaries. Radius changes the character of a shape.
				Elevation suggests depth. Use them to explain relationships—not to
				decorate every rectangle.
			</PageHeading>
			<GeometryComparison />
			<GeometryPlayground />
			<section className="section" aria-labelledby="geometry-radius-heading">
				<h2 id="geometry-radius-heading">
					Corners are a family, not a slider.
				</h2>
				<p className="muted reading">
					A small radius can keep controls crisp. Softer panels change the tone.
					A pill is useful for a short badge, not a default for every container.
					These examples preview semantic roles from the actual CSS catalog.
				</p>
				<div className="geometry-radius-list">
					{radiusTokens.map((token) => (
						<article key={token.id} className="geometry-radius-row">
							<div>
								<code>{token.name}</code>
								<p className="muted">
									<code>{token.value}</code>
								</p>
							</div>
							<div
								className="geometry-radius-preview"
								style={{ borderRadius: `var(${token.name})` }}
							>
								Same content
							</div>
						</article>
					))}
				</div>
				<h3>Nested corners should relate to the inset.</h3>
				<p className="muted reading">
					Repeating the same radius on an outer container and inset panel can
					make their curves feel unrelated. Start with inner radius ≈ outer
					radius − padding − outer border width, clamp at zero, then adjust
					optically. This is a useful starting point, not a universal law.
				</p>
				<div className="geometry-nested-pair">
					<article>
						<h3>Same radius repeated</h3>
						<div className="geometry-nested-outer">
							<div className="geometry-nested-inner geometry-nested-repeated">
								An inset region
							</div>
						</div>
					</article>
					<article>
						<h3>Radius follows the inset</h3>
						<div className="geometry-nested-outer">
							<div className="geometry-nested-inner">An inset region</div>
						</div>
					</article>
				</div>
			</section>
			<section className="section" aria-labelledby="geometry-rules-heading">
				<h2 id="geometry-rules-heading">Give each signal one job.</h2>
				<div className="geometry-guidelines">
					<article className="panel">
						<h3>Border is not focus</h3>
						<p>
							A stronger border can distinguish a boundary. Keyboard focus is a
							separate, visible indicator outside the control; don't replace it
							with a subtle outline that looks like the default border.
						</p>
					</article>
					<article className="panel">
						<h3>Depth is a relationship</h3>
						<p>
							Dark themes often need surface differences and borders because
							dark shadows have less room to show up. Increasing shadow opacity
							can't fix every hierarchy problem. Avoid adding white glows just
							to make a shadow visible.
						</p>
					</article>
					<article className="panel">
						<h3>Shape is not affordance</h3>
						<p>
							Rounded corners don't make a panel clickable. A shadow doesn't
							turn a card into a button. Controls still need clear labels,
							native semantics, and interaction states.
						</p>
					</article>
				</div>
			</section>
			<section className="section">
				<h2>The vocabulary lives in CSS.</h2>
				<div className="geometry-token-list">
					{vocabulary.map((token) => (
						<div key={token.id}>
							<code>{token.name}</code>
							<code className="muted">{token.value}</code>
						</div>
					))}
				</div>
				<p className="muted reading">
					The shadow shapes stay consistent between themes; their color mappings
					change. Panel context tokens select a border, radius, and shadow
					without changing the component. Existing workbench corners remain
					unchanged.
				</p>
				<Link to="/tokens">
					Inspect the values, aliases, and theme overrides →
				</Link>
			</section>
		</>
	);
}
