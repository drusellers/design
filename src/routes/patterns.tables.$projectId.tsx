import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Breadcrumbs } from "../components/navigation/Breadcrumbs";
import { PageHeading } from "../components/PageHeading";
import {
	defaultTableSearch,
	formatBudget,
	formatProjectDate,
	projects,
} from "../tables/projects";

export const Route = createFileRoute("/patterns/tables/$projectId")({
	loader: ({ params }) => {
		const project = projects.find((item) => item.id === params.projectId);
		if (!project) throw notFound();
		return project;
	},
	head: ({ loaderData }) => {
		let title = "Project details — Design";
		if (loaderData) title = `${loaderData.name} — Design`;
		return { meta: [{ title }] };
	},
	component: ProjectDetail,
	notFoundComponent: () => (
		<section className="section">
			<h1>Project not found.</h1>
			<p>That sample project doesn't exist.</p>
			<Link
				className="control-link"
				to="/patterns/tables"
				search={defaultTableSearch}
			>
				Back to projects
			</Link>
		</section>
	),
});
function ProjectDetail() {
	const project = Route.useLoaderData();
	const search = Route.useSearch();
	let budget = "Not set";
	if (project.budgetCents !== null) budget = formatBudget(project.budgetCents);
	return (
		<>
			<Breadcrumbs
				label="Project path"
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
							<Link
								to="/patterns/tables"
								search={search}
								activeOptions={{ exact: true }}
							>
								Projects
							</Link>
						),
					},
				]}
				current={project.name}
			/>
			<p className="projects-back">
				<Link className="control-link" to="/patterns/tables" search={search}>
					← Back to projects
				</Link>
			</p>
			<PageHeading
				number="02"
				category="Patterns / Data tables"
				title={project.name}
			>
				{project.description}
			</PageHeading>
			<article className="projects-detail" data-surface="1">
				<p className="eyebrow">Fictional project / {project.code}</p>
				<dl>
					<div>
						<dt>Status</dt>
						<dd>
							<span className="projects-status">{project.status}</span>
						</dd>
					</div>
					<div>
						<dt>Lead</dt>
						<dd>{project.lead}</dd>
					</div>
					<div>
						<dt>Updated</dt>
						<dd>
							<time dateTime={project.updated}>
								{formatProjectDate(project.updated)}
							</time>
						</dd>
					</div>
					<div>
						<dt>Tasks</dt>
						<dd className="projects-detail-number">{project.tasks}</dd>
					</div>
					<div>
						<dt>Budget (USD)</dt>
						<dd className="projects-detail-number">{budget}</dd>
					</div>
				</dl>
				<p className="projects-secondary">
					A real navigation destination, not a clickable-looking row with no
					behavior. Returning to the table preserves your filters and ordering.
					These are static demo records, not live project data.
				</p>
			</article>
		</>
	);
}
