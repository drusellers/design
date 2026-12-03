import tokens from "virtual:token-catalog";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeading } from "../components/PageHeading";
import { ScreenCalculator } from "../components/specimens/ScreenCalculator";
import { ViewportReadout } from "../components/specimens/ViewportReadout";
import {
	estimateCssArea,
	formatArea,
	screenComparisons,
} from "../screens/screenSizes";
import stylesheet from "../styles/screens.css?url";

export const Route = createFileRoute("/tokens/screens")({
	head: () => ({
		meta: [{ title: "Screen sizes & viewports — Design" }],
		links: [{ rel: "stylesheet", href: stylesheet }],
	}),
	component: Screens,
});
const constraints = tokens.filter(
	(token) =>
		token.selector === ":root" &&
		["--content-reading", "--content-form", "--content-page"].includes(
			token.name,
		),
);
const opportunities = [
	{
		id: "narrow",
		title: "Narrow: prioritize",
		note: "One primary task. Stack supporting context, keep text readable, and preserve touch targets.",
	},
	{
		id: "roomy",
		title: "Roomy: relate",
		note: "Navigation and the work can sit together. Let supporting details follow the main task.",
	},
	{
		id: "expansive",
		title: "Expansive: coordinate",
		note: "Use adjacent panels for genuinely useful context. Don't stretch a paragraph or form to fill every pixel.",
	},
];
function Screens() {
	return (
		<>
			<PageHeading number="06" title="Design for the space, not the sticker.">
				Mobile, 4K, and 5K describe very different things unless we account for
				pixel mapping, scaling, zoom, and the browser window. Layout responds to
				available CSS space—not the resolution printed on the box.
			</PageHeading>
			<section className="section" aria-labelledby="screens-comparison-heading">
				<h2 id="screens-comparison-heading">4K vs. 5K vs. mobile</h2>
				<p className="muted reading">
					These are illustrative full-area estimates, before browser chrome and
					page zoom. “4K” here means UHD (3840 × 2160); “5K” means 5120 × 2880.
					A 5120 × 2160 5K2K ultrawide is a different shape.
				</p>
				<section
					className="screens-table-scroll"
					aria-label="Scrollable screen size comparison"
					// biome-ignore lint/a11y/noNoninteractiveTabindex: Keep the comparison table keyboard-scrollable on narrow screens.
					tabIndex={0}
				>
					<table className="screens-table">
						<caption className="sr-only">
							Screen resolution and CSS area examples
						</caption>
						<thead>
							<tr>
								<th scope="col">Example</th>
								<th scope="col">Physical pixels</th>
								<th scope="col">Effective scale</th>
								<th scope="col">Nominal CSS area</th>
								<th scope="col">Design implication</th>
							</tr>
						</thead>
						<tbody>
							{screenComparisons.map((example) => {
								const area = estimateCssArea({
									...example,
									pageZoom: 1,
									windowFraction: 1,
								});
								return (
									<tr key={example.id}>
										<th scope="row">{example.label}</th>
										<td className="screens-numeric">
											{formatArea(example.panelWidth, example.panelHeight)}
										</td>
										<td>{example.scaleLabel}</td>
										<td className="screens-numeric">
											{formatArea(area.width, area.height)}
										</td>
										<td>{example.implication}</td>
									</tr>
								);
							})}
						</tbody>
					</table>
				</section>
				<aside className="note">
					<strong>
						4K at 150% and 5K at 200% both estimate 2560 × 1440 CSS pixels.
					</strong>{" "}
					The 5K panel can render the same layout with more physical detail.
					That isn't a reason to give it a different navigation or make its text
					larger. Real OS scaling, compositor behavior, zoom, and window size
					can differ from this simple model.
				</aside>
			</section>
			<ViewportReadout />
			<p className="reading">
				<Link className="control-link" to="/tokens/containers">
					See Screen → Page → Reading container diagrams →
				</Link>
			</p>
			<ScreenCalculator />
			<section className="section" aria-labelledby="screen-opportunity-heading">
				<h2 id="screen-opportunity-heading">
					Let more space add useful relationships.
				</h2>
				<p className="muted reading">
					These are layout schematics, not screenshots, breakpoint definitions,
					or device emulators. The same tasks can be arranged differently as
					content pressure changes.
				</p>
				<div className="screens-opportunities">
					{opportunities.map((item) => (
						<article key={item.id}>
							<h3>{item.title}</h3>
							<figure
								className="screens-diagram"
								data-layout={item.id}
								aria-label={`${item.title} layout schematic`}
							>
								<div className="screens-diagram-nav">Nav</div>
								<div className="screens-diagram-work">Primary work</div>
								<div className="screens-diagram-detail">Supporting context</div>
							</figure>
							<p className="muted">{item.note}</p>
						</article>
					))}
				</div>
			</section>
			<section className="section" aria-labelledby="screen-task-heading">
				<h2 id="screen-task-heading">Match the width to the task.</h2>
				<div className="screens-constraints">
					{constraints.map((token) => (
						<article className="panel" key={token.id}>
							<code>{token.name}</code>
							<code className="muted">{token.value}</code>
						</article>
					))}
				</div>
				<div className="reading section">
					<h3>Reading doesn't need the whole monitor.</h3>
					<p>
						Constrain line length even on an ultrawide. Forms need coherent
						label-to-field relationships. Tables, boards, and multi-pane tools
						can legitimately use more space when it makes comparison or
						coordination easier.
					</p>
					<p className="muted">
						The roles above come from our actual CSS. A max-width is a ceiling,
						not a fixed canvas. Rem follows text preferences; it is not
						guaranteed to equal 16 CSS pixels.
					</p>
				</div>
			</section>
			<section className="section" aria-labelledby="screens-rules-heading">
				<h2 id="screens-rules-heading">Test windows, not just devices.</h2>
				<div className="screens-guidelines">
					<article className="panel">
						<h3>Resolution isn't physical size</h3>
						<p>
							A 27-inch and a much larger 4K display can have the same pixel
							count and different viewing conditions. The browser cannot
							reliably measure physical inches or viewing distance.
						</p>
					</article>
					<article className="panel">
						<h3>A desktop can be narrow</h3>
						<p>
							A browser snapped beside another app may have phone-like space on
							a 5K screen. Reflow by available width rather than assuming that
							desktop means a wide layout.
						</p>
					</article>
					<article className="panel">
						<h3>Zoom is part of the test</h3>
						<p>
							Desktop page zoom generally reduces available CSS layout space.
							Pinch zoom usually reduces the visible portion instead. Test
							keyboard access, reflow, long content, and text enlargement—not
							only a device preset.
						</p>
					</article>
				</div>
				<p className="muted reading">
					Choose breakpoints where the content needs to reflow. Use Grid,
					Flexbox, and container queries to express constraints. A 4K or 5K
					hardware label should not be a feature flag for your interface.
				</p>
			</section>
		</>
	);
}
