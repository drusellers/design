import tokens from "virtual:token-catalog";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeading } from "../components/PageHeading";
import {
	SurfaceComposition,
	SurfaceExperiments,
} from "../components/specimens/SurfaceSpecimen";
import stylesheet from "../styles/surfaces.css?url";

export const Route = createFileRoute("/tokens/surfaces")({
	head: () => ({
		meta: [{ title: "Surfaces — Design" }],
		links: [{ rel: "stylesheet", href: stylesheet }],
	}),
	component: Surfaces,
});
const levels = tokens.filter(
	(token) => /^--surface-[0-3]$/.test(token.name) && token.selector === ":root",
);
const themes: ("light" | "dark")[] = ["light", "dark"];

function Surfaces() {
	return (
		<>
			<PageHeading number="04" title="A color needs somewhere to live.">
				Surfaces establish the context for text, borders, and controls. Light
				and dark modes preserve those relationships—not necessarily the same
				color values.
			</PageHeading>
			<section
				className="section reading"
				aria-labelledby="theme-preference-heading"
			>
				<h2 id="theme-preference-heading">A default is not a mandate.</h2>
				<p>
					Start with the person’s system preference, not a fixed light or dark
					theme. System follows changes to the OS appearance. An explicit Light,
					Dark, or Solarized choice takes precedence and is remembered on this
					browser across visits; choosing System resumes following the OS.
				</p>
				<p>
					Someone who usually works in dark mode may choose light for a
					screenshot. Keep the control easy to reach without changing content,
					form edits, or density. For a temporary workbench change, switch back
					when finished: the selector saves each choice, rather than treating it
					as a separate temporary override.
				</p>
				<p>
					Local previews establish their own theme without replacing that saved
					preference. Theme contexts remap semantic CSS tokens together; they do
					not invert colors or change the meaning of components. Native controls
					receive the matching color scheme. If browser storage is unavailable,
					manual choices still work for the current visit.
				</p>
			</section>
			<section
				className="section"
				aria-labelledby="surface-composition-heading"
			>
				<h2 id="surface-composition-heading">
					Same structure. Different expression.
				</h2>
				<p className="muted reading">
					Compare a page, panel, inset field, raised region, and floating
					popover. Each example owns its theme, regardless of the workbench
					control above. These are static specimens, not working form fields or
					menus.
				</p>
				<div className="surface-comparison">
					{themes.map((theme) => (
						<SurfaceComposition key={theme} theme={theme} />
					))}
				</div>
				<aside className="note">
					<strong>A number isn't a brightness instruction.</strong> Our levels
					describe separation from the page plane. Dark surfaces often get
					lighter as they rise; light surfaces can share a fill and rely more on
					borders or shadows. An inset can return to surface 0 inside a panel.
					These neutral values are still scaffolding.
				</aside>
			</section>
			<section className="section" aria-labelledby="surface-color-heading">
				<h2 id="surface-color-heading">Perception is not composition.</h2>
				<p className="muted reading">
					Surroundings can change how a color appears without changing its
					value. Transparency actually changes the rendered result. Neither
					automatically guarantees readable contrast.
				</p>
				<div className="surface-comparison">
					{themes.map((theme) => (
						<SurfaceExperiments key={theme} theme={theme} />
					))}
				</div>
			</section>
			<section className="section" aria-labelledby="surface-contract-heading">
				<h2 id="surface-contract-heading">
					A surface brings its own relationships.
				</h2>
				<p className="muted reading">
					At a surface boundary, map the background, primary text, secondary
					text, and border together. Descendant text inherits a sensible
					foreground. Another surface re-establishes the contract. Buttons still
					use action tokens; being on a panel doesn't turn a button into a
					panel.
				</p>
				<div className="surface-contract-list">
					{levels.map((token) => {
						const level = token.name.slice("--surface-".length);
						return (
							<article className="surface-contract-row" key={token.id}>
								<h3>Surface {level}</h3>
								<ul>
									<li>
										<code>{token.name}</code>
									</li>
									<li>
										<code>--text-on-surface-{level}</code>
									</li>
									<li>
										<code>--text-secondary-on-surface-{level}</code>
									</li>
									<li>
										<code>--border-on-surface-{level}</code>
									</li>
								</ul>
							</article>
						);
					})}
				</div>
				<p className="muted reading">
					The local <code>data-surface</code> context maps those pairs to{" "}
					<code>--surface-background</code>, <code>--surface-foreground</code>,{" "}
					<code>--surface-secondary</code>, and <code>--surface-border</code>.
					Background fills don't change descendant colors by magic; those
					mappings and normal CSS inheritance do the work.
				</p>
				<Link to="/tokens">Inspect the actual token declarations →</Link>
			</section>
		</>
	);
}
