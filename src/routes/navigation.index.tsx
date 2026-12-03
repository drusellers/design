import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { TextInput } from "../components/controls/TextInput";
import { Breadcrumbs } from "../components/navigation/Breadcrumbs";
import { InPageTabs } from "../components/navigation/InPageTabs";
import { useWorkbench } from "../components/Workbench";
import { navigationMechanisms } from "../navigation/guidance";
import { defaultTableSearch, projects } from "../tables/projects";

export const Route = createFileRoute("/navigation/")({
	head: () => ({ meta: [{ title: "Navigation components — Design" }] }),
	component: NavigationComponents,
});

function NavigationComponents() {
	const project = projects[0];
	const { hydrated } = useWorkbench();
	const [note, setNote] = useState("");
	return (
		<>
			<section
				className="section"
				aria-labelledby="navigation-mechanisms-heading"
			>
				<h2 id="navigation-mechanisms-heading">
					Pick the behavior before the shape.
				</h2>
				<section
					className="navigation-table-scroll"
					aria-label="Scrollable navigation component guide"
					// biome-ignore lint/a11y/noNoninteractiveTabindex: Keep the comparison keyboard-scrollable.
					tabIndex={0}
				>
					<table className="navigation-table">
						<caption className="sr-only">
							Navigation component responsibilities
						</caption>
						<thead>
							<tr>
								<th scope="col">Component</th>
								<th scope="col">Job</th>
								<th scope="col">Behavior</th>
							</tr>
						</thead>
						<tbody>
							{navigationMechanisms.map((item) => (
								<tr key={item.name}>
									<th scope="row">{item.name}</th>
									<td>{item.job}</td>
									<td>{item.behavior}</td>
								</tr>
							))}
						</tbody>
					</table>
				</section>
				<nav className="navigation-contents" aria-label="On this page">
					{/* biome-ignore lint/a11y/noRedundantRoles: Preserve list semantics in Safari/VoiceOver when list styling is removed. */}
					<ul role="list">
						<li>
							<a className="control-link" href="#breadcrumb-example-heading">
								Breadcrumbs
							</a>
						</li>
						<li>
							<a className="control-link" href="#panel-tabs-example-heading">
								In-page tabs
							</a>
						</li>
						<li>
							<a className="control-link" href="#return-links-heading">
								Return links
							</a>
						</li>
					</ul>
				</nav>
			</section>
			<section className="section">
				<h2 id="breadcrumb-example-heading" tabIndex={-1}>
					Breadcrumbs: ancestry, not a click trail.
				</h2>
				<p className="muted reading">
					This is a project in the fictional Projects collection. Both ancestors
					have real destinations. The current item is text; separators are
					decorative and aren't announced.
				</p>
				<div className="navigation-example">
					<Breadcrumbs
						label="Project hierarchy"
						ancestors={[
							{
								id: "workbench",
								link: (
									<Link to="/" activeOptions={{ exact: true }}>
										Workbench
									</Link>
								),
							},
							{
								id: "projects",
								link: (
									<Link to="/patterns/tables" search={defaultTableSearch}>
										Projects
									</Link>
								),
							},
						]}
						current={project.name}
					/>
					<Link
						className="control-link"
						to="/patterns/tables/$projectId"
						params={{ projectId: project.id }}
						search={defaultTableSearch}
					>
						Open Atlas project detail
					</Link>
				</div>
				<p className="muted reading">
					No fabricated “Components” breadcrumb points at an unrelated page. If
					a category has no meaningful landing destination, don't invent a link
					for it.
				</p>
			</section>
			<section className="section">
				<h2 id="panel-tabs-example-heading" tabIndex={-1}>
					Page tabs and panel tabs are different.
				</h2>
				<p className="muted reading">
					Overview / Activity / Settings above are page links. Try opening one
					in a new tab: it has a usable URL. Below are actual in-page tabs for{" "}
					{project.name}; the page URL doesn't change.
				</p>
				<InPageTabs
					label="Atlas project panels"
					disabled={!hydrated}
					panels={[
						{
							id: "summary",
							label: "Summary",
							content: (
								<>
									<h3>Atlas summary</h3>
									<p>{project.description}</p>
									<dl className="navigation-facts">
										<div>
											<dt>Lead</dt>
											<dd>{project.lead}</dd>
										</div>
										<div>
											<dt>Status</dt>
											<dd>{project.status}</dd>
										</div>
									</dl>
								</>
							),
						},
						{
							id: "activity",
							label: "Activity",
							content: (
								<>
									<h3>Atlas activity</h3>
									<p>
										This fictional record was last updated on{" "}
										<time dateTime={project.updated}>{project.updated}</time>.
										It has {project.tasks} tasks.
									</p>
									<p>
										This panel is another view of the same project, not a
										history of your navigation.
									</p>
								</>
							),
						},
						{
							id: "note",
							label: "Local note",
							content: (
								<>
									<h3>Keep panel state</h3>
									<TextInput
										id="navigation-local-note"
										label="Example note"
										value={note}
										disabled={!hydrated}
										maxLength={200}
										hint="Switch panels and return: the note stays. Leaving this demo or reloading resets it; this is not a saved project note or a navigation guard."
										onChange={(event) => setNote(event.target.value)}
									/>
								</>
							),
						},
					]}
				/>
				<p className="note reading">
					Focus and selection are intentionally separate. Moving with arrow keys
					does not open a panel until you activate its tab. There is one
					tab-list stop; inactive panels remain mounted but hidden from
					navigation and assistive technology.
				</p>
			</section>
			<section className="section reading">
				<h2 id="return-links-heading" tabIndex={-1}>
					Name the return destination.
				</h2>
				<p>
					Use “Return to active projects” when that is the destination, not a
					history-dependent generic Back button. Filters and ordering belong in
					the destination URL; a direct visit should still have a predictable
					route out.
				</p>
				<Link
					className="control-link"
					to="/patterns/tables"
					search={{
						...defaultTableSearch,
						status: "Active",
						sort: "name",
						direction: "asc",
					}}
				>
					Return to active projects
				</Link>
				<p className="muted">
					Contents links above move within this document. Adjacent-section links
					below move to a sibling page. Neither marks a workflow step complete
					or saves an edit.
				</p>
				<div className="navigation-actions">
					<Link className="control-link" to="/tokens/navigation">
						Read the wayfinding foundation →
					</Link>
					<Link className="control-link" to="/navigation/activity">
						Next section: Activity →
					</Link>
				</div>
			</section>
		</>
	);
}
