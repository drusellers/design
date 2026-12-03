import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
	formatBudget,
	formatProjectDate,
	nextSort,
	projectStatuses,
	projects,
	type SortColumn,
	selectProjects,
	summarizeProjects,
	type TableSearch,
} from "../../tables/projects";
import { Button } from "../controls/Button";
import { Select } from "../controls/Select";
import { TextInput } from "../controls/TextInput";
import { useWorkbench } from "../Workbench";

type TablePhase =
	| { kind: "ready" }
	| { kind: "loading"; retry: boolean }
	| { kind: "error" }
	| { kind: "empty" };
const columns: { name: SortColumn; label: string; numeric: boolean }[] = [
	{ name: "name", label: "Project", numeric: false },
	{ name: "status", label: "Status", numeric: false },
	{ name: "lead", label: "Lead", numeric: false },
	{ name: "updated", label: "Updated", numeric: false },
	{ name: "tasks", label: "Tasks", numeric: true },
	{ name: "budget", label: "Budget (USD)", numeric: true },
];

export function ProjectsTable({
	search,
	onSearchChange,
}: {
	search: TableSearch;
	onSearchChange: (search: TableSearch) => void;
}) {
	const { hydrated } = useWorkbench();
	const scrollRef = useRef<HTMLElement>(null);
	const [phase, setPhase] = useState<TablePhase>({ kind: "ready" });
	const rows = selectProjects(projects, search);
	const total = summarizeProjects(rows);
	const filtersActive = Boolean(search.query || search.status !== "all");
	const loading = phase.kind === "loading";
	const disabled = !hydrated || loading;

	useEffect(() => {
		if (phase.kind !== "ready") scrollRef.current?.scrollTo({ left: 0 });
	}, [phase.kind]);
	useEffect(() => {
		if (phase.kind !== "loading" || !phase.retry) return;
		const timer = setTimeout(() => setPhase({ kind: "ready" }), 800);
		return () => clearTimeout(timer);
	}, [phase]);

	function clearFilters() {
		onSearchChange({ ...search, query: "", status: "all" });
		document.getElementById("project-search")?.focus();
	}
	let announcement = `${rows.length} of ${projects.length} projects shown.`;
	if (phase.kind === "loading")
		announcement = "Loading projects. Filters and sort are preserved.";
	if (phase.kind === "error")
		announcement =
			"Projects couldn't be loaded. Filters and sort are preserved.";
	if (phase.kind === "empty")
		announcement = "This workspace has no projects yet.";
	let sortDirection = "ascending";
	if (search.direction === "desc") sortDirection = "descending";
	const sortedColumn = columns.find((column) => column.name === search.sort);
	if (phase.kind === "ready")
		announcement += ` Sorted by ${sortedColumn?.label ?? search.sort}, ${sortDirection}.`;

	return (
		<div className="projects-pattern">
			<div className="projects-demo-toolbar">
				<label htmlFor="table-demo-state">
					Table demo state
					<Select
						id="table-demo-state"
						value={phase.kind}
						disabled={!hydrated}
						onChange={(event) => {
							const value = event.target.value;
							if (value === "loading")
								setPhase({ kind: "loading", retry: false });
							if (value === "ready" || value === "error" || value === "empty")
								setPhase({ kind: value });
						}}
					>
						<option value="ready">Populated</option>
						<option value="loading">Loading</option>
						<option value="error">Load error</option>
						<option value="empty">Empty workspace</option>
					</Select>
				</label>
				<p className="muted">
					Fictional records. Loading is held for inspection; retry simulates an
					800ms request.
				</p>
			</div>
			<section
				className="projects-panel"
				data-surface="1"
				aria-labelledby="projects-heading"
			>
				<header className="projects-panel-heading">
					<div>
						<h2 id="projects-heading">Projects</h2>
						<p className="projects-secondary">
							A small portfolio to scan, compare, and open.
						</p>
					</div>
					<span className="projects-sample-label">Sample data</span>
				</header>
				<div className="projects-filters">
					<div className="projects-search">
						<TextInput
							id="project-search"
							label="Search projects"
							type="search"
							value={search.query}
							maxLength={100}
							disabled={disabled}
							hint="Search project name, code, or lead."
							onChange={(event) =>
								onSearchChange({ ...search, query: event.target.value })
							}
						/>
					</div>
					<label htmlFor="project-status">
						Project status
						<Select
							id="project-status"
							value={search.status}
							disabled={disabled}
							onChange={(event) => {
								const value = event.target.value;
								if (
									value === "all" ||
									value === "Active" ||
									value === "Paused" ||
									value === "Complete" ||
									value === "Draft"
								)
									onSearchChange({ ...search, status: value });
							}}
						>
							<option value="all">All statuses</option>
							{projectStatuses.map((status) => (
								<option key={status}>{status}</option>
							))}
						</Select>
					</label>
					<Button
						variant="secondary"
						disabled={disabled || !filtersActive}
						onClick={clearFilters}
					>
						Clear filters
					</Button>
				</div>
				<p className="projects-result-count" role="status">
					{announcement}
				</p>
				<p id="projects-scroll-hint" className="projects-scroll-hint">
					On narrow screens, scroll horizontally. Project names stay visible. A
					row highlight helps scanning; only its link navigates.
				</p>
				<section
					className="projects-table-scroll"
					ref={scrollRef}
					aria-label="Scrollable projects table"
					aria-describedby="projects-scroll-hint"
					aria-busy={loading}
					// biome-ignore lint/a11y/noNoninteractiveTabindex: Preserve keyboard access to horizontally scrollable data.
					tabIndex={0}
				>
					<table className="projects-table">
						<caption className="sr-only">Projects</caption>
						<colgroup>
							<col className="projects-name-column" />
							<col />
							<col />
							<col />
							<col />
							<col />
						</colgroup>
						<thead>
							<tr>
								{columns.map((column) => {
									let ariaSort: "ascending" | "descending" | undefined;
									let icon = "↕";
									if (column.name === search.sort) {
										ariaSort = "ascending";
										icon = "↑";
										if (search.direction === "desc") {
											ariaSort = "descending";
											icon = "↓";
										}
									}
									const next = nextSort(search, column.name);
									let nextDirection = "ascending";
									if (next.direction === "desc") nextDirection = "descending";
									let className = "";
									if (column.numeric) className = "projects-numeric";
									return (
										<th
											key={column.name}
											scope="col"
											className={className}
											aria-sort={ariaSort}
										>
											<button
												className="projects-sort"
												type="button"
												disabled={!hydrated || phase.kind !== "ready"}
												aria-label={`${column.label}, sort ${nextDirection}`}
												onClick={() => onSearchChange({ ...search, ...next })}
											>
												<span>{column.label}</span>
												<span aria-hidden="true">{icon}</span>
											</button>
										</th>
									);
								})}
							</tr>
						</thead>
						<tbody>
							{phase.kind === "loading" && (
								<tr>
									<td colSpan={6}>
										<div className="projects-state">
											<h3>Loading projects…</h3>
											<p>
												Don't mistake an in-progress request for an empty
												workspace.
											</p>
										</div>
									</td>
								</tr>
							)}
							{phase.kind === "error" && (
								<tr>
									<td colSpan={6}>
										<div className="projects-state">
											<div role="alert">
												<h3>Couldn't load projects.</h3>
												<p>
													Your filters are still here. Try again without
													starting over.
												</p>
											</div>
											<Button
												variant="secondary"
												disabled={!hydrated}
												onClick={() =>
													setPhase({ kind: "loading", retry: true })
												}
											>
												Retry loading
											</Button>
										</div>
									</td>
								</tr>
							)}
							{phase.kind === "empty" && (
								<tr>
									<td colSpan={6}>
										<div className="projects-state">
											<h3>No projects yet.</h3>
											<p>This is an empty workspace, not a failed search.</p>
											<Button
												variant="secondary"
												disabled={!hydrated}
												onClick={() => setPhase({ kind: "ready" })}
											>
												Load example projects
											</Button>
										</div>
									</td>
								</tr>
							)}
							{phase.kind === "ready" && rows.length === 0 && (
								<tr>
									<td colSpan={6}>
										<div className="projects-state">
											<h3>No matching projects.</h3>
											<p>
												The workspace has records, but none match these filters.
											</p>
											<Button variant="secondary" onClick={clearFilters}>
												Clear filters
											</Button>
										</div>
									</td>
								</tr>
							)}
							{phase.kind === "ready" &&
								rows.map((project) => (
									<tr key={project.id} className="projects-data-row">
										<th scope="row">
											<Link
												className="control-link projects-project-link"
												to="/patterns/tables/$projectId"
												params={{ projectId: project.id }}
												search={search}
											>
												{project.name}
											</Link>
											<span className="projects-code">{project.code}</span>
										</th>
										<td>
											<span className="projects-status">{project.status}</span>
										</td>
										<td>{project.lead}</td>
										<td className="projects-date">
											<time dateTime={project.updated}>
												{formatProjectDate(project.updated)}
											</time>
										</td>
										<td className="projects-numeric">{project.tasks}</td>
										<td className="projects-numeric">
											{project.budgetCents !== null &&
												formatBudget(project.budgetCents)}
											{project.budgetCents === null && (
												<>
													<span aria-hidden="true">—</span>
													<span className="sr-only">Not set</span>
												</>
											)}
										</td>
									</tr>
								))}
						</tbody>
						{phase.kind === "ready" && rows.length > 0 && (
							<tfoot>
								<tr>
									<th scope="row" colSpan={4}>
										Visible totals
									</th>
									<td className="projects-numeric">{total.tasks}</td>
									<td className="projects-numeric">
										{formatBudget(total.budgetCents)}
									</td>
								</tr>
							</tfoot>
						)}
					</table>
				</section>
				{phase.kind === "ready" && rows.length > 0 && (
					<p className="projects-footnote">
						Totals include only visible rows. Unset budgets are excluded; $0.00
						is a real zero, not a missing value. Statuses use words, not color
						alone.
					</p>
				)}
			</section>
		</div>
	);
}
