import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeading } from "../components/PageHeading";
import { CardOveruseComparison } from "../components/specimens/CardOveruseComparison";
import stylesheet from "../styles/hierarchy.css?url";
import { defaultTableSearch } from "../tables/projects";

export const Route = createFileRoute("/patterns/card-overuse")({
	head: () => ({
		meta: [{ title: "Card overuse — Design" }],
		links: [{ rel: "stylesheet", href: stylesheet }],
	}),
	component: CardOveruse,
});
function CardOveruse() {
	return (
		<>
			<PageHeading
				number="03"
				category="Patterns / Anti-pattern"
				title="A card isn't a substitute for hierarchy."
			>
				When every heading, paragraph, and piece of metadata gets its own
				container, the page can become a collection of equally loud rectangles.
				The problem isn't cards. It's using boundaries instead of explaining
				relationships.
			</PageHeading>
			<p className="reading">
				<Link className="control-link" to="/tokens/hierarchy">
					Start with the foundation: what information hierarchy means →
				</Link>
			</p>
			<CardOveruseComparison />
			<section className="section reading">
				<h2>Why the card-heavy version struggles.</h2>
				<ol className="hierarchy-questions">
					<li>
						<h3>Containment implies independence</h3>
						<p>
							A box suggests “this is a unit.” Separating a heading from the
							text it introduces or splitting related facts across cards can
							imply the wrong relationships.
						</p>
					</li>
					<li>
						<h3>Decoration competes with the task</h3>
						<p>
							Repeated borders, shadows, and padding demand attention without
							necessarily telling you what to read first or what to do next.
						</p>
					</li>
					<li>
						<h3>Nesting spends space twice</h3>
						<p>
							Padding inside padding shrinks the useful reading area, especially
							on mobile. It can make a short explanation feel like a dashboard.
						</p>
					</li>
				</ol>
			</section>
			<section
				className="section"
				aria-labelledby="grouping-alternatives-heading"
			>
				<h2 id="grouping-alternatives-heading">
					Other ways to say “these belong together.”
				</h2>
				<dl className="hierarchy-cue-list">
					<div>
						<dt>A heading + shared edge</dt>
						<dd>
							Name the group, align its content, and let people scan down a
							predictable edge. A section doesn't need an enclosing rectangle to
							exist.
						</dd>
					</div>
					<div>
						<dt>Proximity + a larger section gap</dt>
						<dd>
							Keep a label near its value and a title near its paragraph.
							Increase separation when the topic changes instead of boxing each
							fragment.
						</dd>
					</div>
					<div>
						<dt>A list or definition list</dt>
						<dd>
							Use a list for related tasks, or label/value pairs for metadata.
							The shared structure does the grouping without turning each row
							into a tile.
						</dd>
					</div>
					<div>
						<dt>A single separator</dt>
						<dd>
							Where adjacent sections need a clearer boundary, a line between
							them can do the job of several full outlines. Use it selectively.
						</dd>
					</div>
					<div>
						<dt>A purposeful surface</dt>
						<dd>
							One surface can separate the whole working area from its
							surroundings. Add nested surfaces only when they express another
							meaningful layer.
						</dd>
					</div>
				</dl>
			</section>
			<section className="section" aria-labelledby="useful-cards-heading">
				<h2 id="useful-cards-heading">Cards still have a job.</h2>
				<p className="muted reading">
					These two cards represent independent resources with different
					destinations. Each has its own identity and purpose; neither encloses
					a stray sentence.
				</p>
				<div className="purposeful-cards">
					<Link className="purposeful-card" to="/patterns/forms">
						<span className="eyebrow">Pattern / Collect</span>
						<h3>Forms</h3>
						<p>
							A contained task with its own validation, save action, and
							recovery.
						</p>
						<span>Explore forms →</span>
					</Link>
					<Link
						className="purposeful-card"
						to="/patterns/tables"
						search={defaultTableSearch}
					>
						<span className="eyebrow">Pattern / Compare</span>
						<h3>Data tables</h3>
						<p>
							When comparing attributes across records matters more than
							browsing tiles.
						</p>
						<span>Explore tables →</span>
					</Link>
				</div>
			</section>
			<section className="section reading">
				<h2>Before adding another box, ask:</h2>
				<ul className="hierarchy-checklist">
					<li>
						Does this content have its own identity, destination, or contained
						task?
					</li>
					<li>
						Does the boundary clarify a relationship that size, alignment, and
						space don't already explain?
					</li>
					<li>
						Are the title and supporting details still obviously connected?
					</li>
					<li>
						What happens to reading space when this stacks on a narrow screen?
					</li>
					<li>If I remove the decoration, can I still tell what matters?</li>
				</ul>
				<p className="muted">
					Card grids are useful for browsing independent items. Tables are often
					better for comparing repeated attributes. Reading pages usually
					benefit from a clear flow. Choose the structure for the task—not
					because a rectangle is easy to generate.
				</p>
				<Link className="control-link" to="/tokens/hierarchy">
					Return to information hierarchy →
				</Link>
			</section>
		</>
	);
}
