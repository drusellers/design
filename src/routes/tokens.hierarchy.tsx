import tokens from "virtual:token-catalog";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeading } from "../components/PageHeading";
import { HierarchyComparison } from "../components/specimens/HierarchyComparison";
import stylesheet from "../styles/hierarchy.css?url";

export const Route = createFileRoute("/tokens/hierarchy")({
	head: () => ({
		meta: [{ title: "Information hierarchy — Design" }],
		links: [{ rel: "stylesheet", href: stylesheet }],
	}),
	component: InformationHierarchy,
});
const vocabulary = tokens.filter(
	(token) => token.selector === ":root" && token.group === "Hierarchy / Role",
);

function InformationHierarchy() {
	return (
		<>
			<PageHeading
				number="07"
				title="Show people what matters, and how it relates."
			>
				Information hierarchy is the deliberate order of attention: what people
				notice first, what they understand next, and which details they can
				return to when needed. It helps people find meaning—not just admire the
				typography.
			</PageHeading>
			<section className="section reading">
				<h2>Answer three questions.</h2>
				<ol className="hierarchy-questions">
					<li>
						<h3>What am I looking at?</h3>
						<p>
							A clear title and short introduction establish purpose and scope.
						</p>
					</li>
					<li>
						<h3>What matters right now?</h3>
						<p>
							The main content and its grouping distinguish the current task
							from supporting context.
						</p>
					</li>
					<li>
						<h3>What can I do next?</h3>
						<p>
							One clear primary action or destination helps people continue
							without treating every link as equally urgent.
						</p>
					</li>
				</ol>
				<p className="muted">
					This isn't a fixed viewing sequence or a promise about where every eye
					will land. It's a set of cues that supports scanning, reading, and
					finding your way back.
				</p>
			</section>
			<HierarchyComparison />
			<section className="section" aria-labelledby="hierarchy-tools-heading">
				<h2 id="hierarchy-tools-heading">
					Build relationships with a small set of cues.
				</h2>
				<dl className="hierarchy-cue-list">
					<div>
						<dt>Size & weight</dt>
						<dd>
							A limited type scale distinguishes a page title from a section
							title, an item label, and supporting copy. Making everything bold
							removes that distinction.
						</dd>
					</div>
					<div>
						<dt>Space & proximity</dt>
						<dd>
							Items close together feel related. Give a section more separation
							than the items inside it. Equal gaps everywhere can make a list of
							details look like unrelated sections.
						</dd>
					</div>
					<div>
						<dt>Alignment & placement</dt>
						<dd>
							A shared edge lets people scan a group. Put necessary context near
							the thing it explains; keep visual order consistent with the
							document's reading and focus order.
						</dd>
					</div>
					<div>
						<dt>Contrast & restraint</dt>
						<dd>
							Emphasis works because other things are quieter. Supporting text
							still needs readable contrast; “less important” never means too
							small or faint to read.
						</dd>
					</div>
					<div>
						<dt>Language & labels</dt>
						<dd>
							A useful heading tells people what a section contains. Better
							wording can remove the need for another badge, border, or
							explanatory container.
						</dd>
					</div>
				</dl>
			</section>
			<section className="section reading">
				<h2>Visual hierarchy and semantic hierarchy work together.</h2>
				<p>
					Size and spacing help sighted readers scan. Real headings, lists,
					labels, and a logical DOM order help assistive technology expose the
					same structure. A larger font is not a substitute for a heading
					element, and a heading level isn't a font-size choice.
				</p>
				<p className="muted">
					The deliberately flat specimen weakens visual cues, not its underlying
					semantics. Don't use CSS to put the “first” item last in the reading
					or keyboard order.
				</p>
			</section>
			<section className="section reading">
				<h2>Start with meaning. Add a boundary when it helps.</h2>
				<p>
					A card can identify an independent object or contained task. It cannot
					decide which paragraph is important or which details belong together.
					Establish the content relationships before choosing a container.
				</p>
				<Link className="control-link" to="/patterns/card-overuse">
					See the anti-pattern: a card around everything →
				</Link>
			</section>
			<section className="section">
				<h2>The cues are token-driven.</h2>
				<p className="muted reading">
					These roles map to the existing type scale, weights, and spacing
					system. Theme changes readability mappings; density changes rhythm.
					Neither should erase the content hierarchy.
				</p>
				<div className="hierarchy-token-list">
					{vocabulary.map((token) => (
						<div key={token.id}>
							<code>{token.name}</code>
							<code className="muted">{token.value}</code>
						</div>
					))}
				</div>
			</section>
		</>
	);
}
