import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeading } from "../components/PageHeading";
import { TransitionSafetyDemo } from "../components/specimens/TransitionSafetyDemo";
import { wayfindingQuestions } from "../navigation/guidance";
import stylesheet from "../styles/navigation-specimens.css?url";
import { defaultTableSearch } from "../tables/projects";

export const Route = createFileRoute("/tokens/navigation")({
	head: () => ({
		meta: [{ title: "Navigation & wayfinding — Design" }],
		links: [{ rel: "stylesheet", href: stylesheet }],
	}),
	component: Wayfinding,
});

function Wayfinding() {
	return (
		<>
			<PageHeading
				number="10"
				title="Know where you are. Know what comes next."
			>
				Navigation makes the available places and the current place
				understandable. A useful return path is optional context. Knowing
				whether it is safe to proceed is a related responsibility—not a job that
				breadcrumbs or tabs can do alone.
			</PageHeading>
			<section
				className="section"
				aria-labelledby="wayfinding-questions-heading"
			>
				<h2 id="wayfinding-questions-heading">
					Four questions. Different kinds of evidence.
				</h2>
				<section
					className="navigation-table-scroll"
					aria-label="Scrollable wayfinding questions"
					// biome-ignore lint/a11y/noNoninteractiveTabindex: Keep the comparison keyboard-scrollable.
					tabIndex={0}
				>
					<table className="navigation-table">
						<caption className="sr-only">
							Wayfinding and safe progression
						</caption>
						<thead>
							<tr>
								<th scope="col">Question</th>
								<th scope="col">What someone needs</th>
								<th scope="col">What can help</th>
							</tr>
						</thead>
						<tbody>
							{wayfindingQuestions.map((item) => (
								<tr key={item.question}>
									<th scope="row">{item.question}</th>
									<td>{item.evidence}</td>
									<td>{item.mechanisms}</td>
								</tr>
							))}
						</tbody>
					</table>
				</section>
				<p className="note reading">
					A visible destination is not a promise that the task is ready. Current
					location, selected content, visited history, and completed work are
					different states.
				</p>
			</section>
			<section className="section reading">
				<h2>Make the map understandable.</h2>
				<ul className="navigation-rules">
					<li>
						Keep global destinations distinct from the current section's
						siblings. Show a useful subset rather than every possible link.
					</li>
					<li>
						Use stable names and a clear current marker. Don't rely on color or
						confuse keyboard focus with the selected location.
					</li>
					<li>
						Breadcrumbs describe meaningful ancestry, not URL fragments or every
						click. Omit them when the hierarchy adds no useful context.
					</li>
					<li>
						Sub-nav links may look like tabs, but remain links. True in-page
						tabs switch related panels and have a different keyboard model.
					</li>
					<li>
						Keep destinations discoverable on narrow screens. Wrapping or a
						deliberate disclosure is better than an unreachable clipped row.
					</li>
				</ul>
				<Link className="control-link" to="/navigation">
					Explore breadcrumbs, page tabs, panel tabs, and return links →
				</Link>
			</section>
			<section className="section reading">
				<h2>A return destination isn't a history claim.</h2>
				<p>
					“Projects” in a breadcrumb is a parent in the information structure.
					“Return to active projects” is a predictable destination with useful
					filters. Browser Back follows actual history and might leave the app.
					These aren't interchangeable.
				</p>
				<p>
					If arrival history is unknown, don't invent it. A direct visit still
					needs a useful route out. Preserve filters and ordering explicitly
					when returning to a result set; a session trail is optional and should
					be labeled as history.
				</p>
				<Link
					className="control-link"
					to="/patterns/tables/$projectId"
					params={{ projectId: "atlas" }}
					search={{
						...defaultTableSearch,
						status: "Active",
						sort: "name",
						direction: "asc",
					}}
				>
					Open Atlas with an active-projects return context →
				</Link>
			</section>
			<TransitionSafetyDemo />
			<section className="section reading">
				<h2>Put the safeguard at the risk—not on every link.</h2>
				<ul className="navigation-rules">
					<li>
						Explain whether the next action navigates, saves, submits,
						publishes, or sends something. A generic “Continue” shouldn't
						conceal an irreversible action.
					</li>
					<li>
						State prerequisites and validation failures near the work. Preserve
						edits and provide a usable recovery path.
					</li>
					<li>
						Interrupt for actual loss or significant consequences, not routine
						movement. Provide an obvious way to keep working without losing
						anything.
					</li>
					<li>
						A production navigation guard must account for relevant router
						transitions, browser Back, reload, and other exits. It is not a
						substitute for autosave, server validation, or authorization.
					</li>
					<li>
						Progress indicators belong to a defined workflow. A visited tab is
						not a completed step.
					</li>
				</ul>
				<div className="navigation-actions">
					<Link className="control-link" to="/patterns/forms">
						Forms and saved baselines →
					</Link>
					<Link className="control-link" to="/patterns/feedback">
						Feedback and recovery →
					</Link>
				</div>
			</section>
		</>
	);
}
