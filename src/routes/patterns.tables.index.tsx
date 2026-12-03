import { createFileRoute } from "@tanstack/react-router";
import { PageHeading } from "../components/PageHeading";
import { ProjectsTable } from "../components/specimens/ProjectsTable";

export const Route = createFileRoute("/patterns/tables/")({
	component: DataTables,
});

function DataTables() {
	const search = Route.useSearch();
	const navigate = Route.useNavigate();
	return (
		<>
			<PageHeading
				number="02"
				category="Patterns"
				title="Make comparison easy."
			>
				A table earns its space when people can scan, compare, and act without
				re-learning the layout for every record. Start with hierarchy and
				alignment—not a grid full of machinery.
			</PageHeading>
			<aside className="note">
				<strong>Try the relationships.</strong> Search, filter by status, or
				sort a column. Change theme and density without losing your place. Open
				a project through its real link; filters and sorting travel with the
				URL.
			</aside>
			<section className="section" aria-label="Projects table exploration">
				<ProjectsTable
					search={search}
					onSearchChange={(next) => {
						navigate({ search: next, replace: true, resetScroll: false });
					}}
				/>
			</section>
			<section className="section">
				<h2>Columns have different jobs.</h2>
				<div className="projects-principles">
					<article className="panel">
						<h3>Identity anchors the row</h3>
						<p>
							The project name is the primary link. Its code is supporting
							information. Don't make every cell another equally loud action.
						</p>
					</article>
					<article className="panel">
						<h3>Numbers line up</h3>
						<p>
							Counts and budgets use tabular figures and right alignment,
							including their headers. Units belong in the heading; zero and
							missing are different facts.
						</p>
					</article>
					<article className="panel">
						<h3>Status is readable</h3>
						<p>
							A short, explicit label communicates state without requiring a
							color legend. Keep the treatment quieter than the project's
							identity.
						</p>
					</article>
				</div>
			</section>
			<section className="section reading">
				<h2>Adornments should guide the eye, not scatter it.</h2>
				<p>
					Scanning a table should feel steady, not like a jagged path between
					competing icons. Use small icon adornments to draw attention to the
					right value, state, or action—not to decorate every cell.
				</p>
				<p>
					Keep icons in consistent positions with consistent spacing. When an
					optional icon is absent, preserve the text's alignment so the eye can
					follow the same edge down the column. Keep routine adornments quiet;
					give emphasis only to something that deserves attention, such as an
					exception that needs action. Icons should support clear labels, not
					replace them.
				</p>
			</section>
			<section className="section reading">
				<h2>A smaller screen is still a table.</h2>
				<p>
					This pattern keeps native table semantics and scrolls inside its own
					region. The identity column stays visible, no columns silently
					disappear, and the region is keyboard-focusable.
				</p>
				<p className="muted">
					We haven't turned rows into cards: that makes cross-row comparison
					harder. Selection, bulk actions, pagination, virtualization, and live
					server data are deliberately out of scope.
				</p>
			</section>
			<section className="section reading">
				<h2>Empty, unmatched, and unavailable aren't synonyms.</h2>
				<p>
					An empty workspace needs a starting point. A filtered table with no
					matches needs a way to clear filters. Loading needs progress feedback.
					A failed request needs a retry that preserves the work already done.
				</p>
				<p className="muted">
					The demo selector freezes states for inspection. Retry is an 800ms
					local simulation, not a network request. Header buttons expose sort
					direction with <code>aria-sort</code>; a live summary announces the
					visible result count and current ordering.
				</p>
			</section>
		</>
	);
}
