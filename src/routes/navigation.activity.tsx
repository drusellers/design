import { createFileRoute, Link } from "@tanstack/react-router";
import { projects } from "../tables/projects";

export const Route = createFileRoute("/navigation/activity")({
	head: () => ({ meta: [{ title: "Activity — Navigation — Design" }] }),
	component: Activity,
});
function Activity() {
	const project = projects[0];
	return (
		<section className="section" aria-labelledby="navigation-activity-heading">
			<h2 id="navigation-activity-heading">Activity</h2>
			<p className="muted reading">
				A sibling page in the Navigation section. Its URL, document title,
				breadcrumb, and current-section marker agree. The workbench focuses main
				after navigation; these links don't use a tablist keyboard model.
			</p>
			<article className="navigation-example">
				<h3>{project.name}</h3>
				<p>{project.description}</p>
				<dl className="navigation-facts">
					<div>
						<dt>Last updated</dt>
						<dd>
							<time dateTime={project.updated}>{project.updated}</time>
						</dd>
					</div>
					<div>
						<dt>Tasks in sample record</dt>
						<dd>{project.tasks}</dd>
					</div>
				</dl>
				<p className="navigation-help">
					Fictional project data, not a live activity feed or your browsing
					history.
				</p>
			</article>
			<nav
				className="navigation-adjacent"
				aria-label="Adjacent navigation sections"
			>
				<Link className="control-link" to="/navigation">
					← Overview
				</Link>
				<Link className="control-link" to="/navigation/settings">
					Next section: Settings →
				</Link>
			</nav>
		</section>
	);
}
