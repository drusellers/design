import tokens from "virtual:token-catalog";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeading } from "../components/PageHeading";

export const Route = createFileRoute("/")({ component: Overview });

function Overview() {
	const count = new Set(tokens.map((token) => token.name)).size;
	return (
		<>
			<PageHeading number="00" title="Make the decisions visible.">
				A place to articulate how I think about design—through the rules,
				relationships, and real examples that make an interface feel coherent.
			</PageHeading>
			<section className="principle">
				<span className="eyebrow">The starting point</span>
				<h2>Tokens first. Components second. Pages third.</h2>
				<p>
					Values live in CSS. Meaning comes from roles. Context changes the
					mapping—not the component.
				</p>
				<div className="metrics">
					<span>
						<strong>{count}</strong> CSS tokens
					</span>
					<span>
						<strong>6</strong> typography roles
					</span>
					<span>
						<strong>2</strong> densities
					</span>
				</div>
			</section>
			<section className="section" aria-labelledby="component-lab-heading">
				<h2 id="component-lab-heading">Looking for working components?</h2>
				<p className="muted reading">
					The component lab holds controls, interaction states, and composed
					patterns. This space stays focused on the decisions behind them.
				</p>
				<Link to="/controls">Open the component lab →</Link>
			</section>
			<div className="overview-grid">
				<Link className="chapter-card" to="/tokens">
					<span className="eyebrow">01 / Inspect</span>
					<h2>The token catalog ↗</h2>
					<p>
						Actual declarations, references, context overrides, and source
						locations. Parsed from the styles this site uses.
					</p>
				</Link>
				<Link className="chapter-card" to="/tokens/typography">
					<span className="eyebrow">02 / Read</span>
					<h2>Typography ↗</h2>
					<p>
						Six roles. A deliberate scale. Font families are replaceable; the
						purpose of the text stays put.
					</p>
				</Link>
				<Link className="chapter-card" to="/tokens/spacing">
					<span className="eyebrow">03 / Arrange</span>
					<h2>Spacing & density ↗</h2>
					<p>
						A small scale, mapped to real jobs. Compare compact and comfortable
						without rewriting a component.
					</p>
				</Link>
				<Link className="chapter-card" to="/tokens/colors">
					<span className="eyebrow">16 / Signal</span>
					<h2>Colors & meaning ↗</h2>
					<p>
						Information, success, warning, danger, and neutral. Keep the
						meaning; adapt the palette to each theme.
					</p>
				</Link>
				<Link className="chapter-card" to="/tokens/surfaces">
					<span className="eyebrow">04 / Context</span>
					<h2>Surfaces ↗</h2>
					<p>
						Background, foreground, and borders as one relationship. Compare
						light and dark without losing the structure.
					</p>
				</Link>
				<Link className="chapter-card" to="/tokens/geometry">
					<span className="eyebrow">05 / Structure</span>
					<h2>Borders, radius & elevation ↗</h2>
					<p>
						The same composition, with different ways to express boundaries,
						shape, and depth.
					</p>
				</Link>
				<Link className="chapter-card" to="/tokens/screens">
					<span className="eyebrow">09 / Adapt</span>
					<h2>Screen sizes & viewports ↗</h2>
					<p>
						Mobile, 4K, and 5K: physical pixels, CSS space, scaling, and useful
						ways to use more room.
					</p>
				</Link>
				<Link className="chapter-card" to="/tokens/hierarchy">
					<span className="eyebrow">10 / Prioritize</span>
					<h2>Information hierarchy ↗</h2>
					<p>
						Explain what matters, what belongs together, and where to go
						next—before adding another boundary.
					</p>
				</Link>
				<Link className="chapter-card" to="/patterns/card-overuse">
					<span className="eyebrow">11 / Question</span>
					<h2>Card overuse ↗</h2>
					<p>
						The same content, over-boxed and regrouped. Cards have a job;
						replacing hierarchy is not it.
					</p>
				</Link>
				<Link className="chapter-card" to="/tokens/containers">
					<span className="eyebrow">13 / Constrain</span>
					<h2>Containers ↗</h2>
					<p>
						Screen, Page, and Reading: use the room without stretching the
						sentence. Scaled diagrams and a live nested composition.
					</p>
				</Link>
				<Link className="chapter-card" to="/tokens/accessibility">
					<span className="eyebrow">14 / Include</span>
					<h2>Accessibility ↗</h2>
					<p>
						Readable structure, keyboard access, useful feedback, and adaptable
						presentation. Test the task, not just the palette.
					</p>
				</Link>
				<Link className="chapter-card" to="/tokens/navigation">
					<span className="eyebrow">15 / Orient</span>
					<h2>Navigation & wayfinding ↗</h2>
					<p>
						Where can I go, where am I, and is it safe to continue? Separate
						orientation from loss prevention.
					</p>
				</Link>
			</div>
			<section className="section">
				<p className="eyebrow">How this works</p>
				<h2>One source, two expressions.</h2>
				<div className="flow">
					<code>Token CSS</code>
					<span aria-hidden="true">→</span>
					<code>Live styles + parsed catalog</code>
					<span aria-hidden="true">→</span>
					<code>Specimens</code>
				</div>
				<p className="muted reading">
					The catalog preserves authored values and their context. The browser
					resolves the cascade. These are complementary views, not competing
					sources of truth.
				</p>
			</section>
		</>
	);
}
