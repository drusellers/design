import { z } from "zod";

export type ProjectStatus = "Active" | "Paused" | "Complete" | "Draft";
export const projectStatuses: ProjectStatus[] = [
	"Active",
	"Paused",
	"Complete",
	"Draft",
];
export type SortColumn =
	| "name"
	| "status"
	| "lead"
	| "updated"
	| "tasks"
	| "budget";
export type SortDirection = "asc" | "desc";
export interface Project {
	id: string;
	code: string;
	name: string;
	description: string;
	status: ProjectStatus;
	lead: string;
	updated: string;
	tasks: number;
	budgetCents: number | null;
}

export const TableSearchSchema = z.object({
	query: z.string().max(100).catch(""),
	status: z.enum(["all", "Active", "Paused", "Complete", "Draft"]).catch("all"),
	sort: z
		.enum(["name", "status", "lead", "updated", "tasks", "budget"])
		.catch("updated"),
	direction: z.enum(["asc", "desc"]).catch("desc"),
});
export type TableSearch = z.infer<typeof TableSearchSchema>;
export const defaultTableSearch = TableSearchSchema.parse({});

/** Fictional fixtures, not live work or client records. Amounts are integer USD cents. */
export const projects: Project[] = [
	{
		id: "atlas",
		code: "PRJ-001",
		name: "Atlas research",
		description:
			"Collect research findings and turn them into a shared set of decisions.",
		status: "Active",
		lead: "Avery Chen",
		updated: "2026-10-16",
		tasks: 12,
		budgetCents: 128450,
	},
	{
		id: "beacon",
		code: "PRJ-002",
		name: "Beacon release",
		description:
			"Coordinate a release across design, engineering, and documentation.",
		status: "Active",
		lead: "Jordan Lee",
		updated: "2026-10-17",
		tasks: 120,
		budgetCents: 2500000,
	},
	{
		id: "cedar",
		code: "PRJ-003",
		name: "Cedar onboarding",
		description: "Make the first-run experience easier to understand.",
		status: "Paused",
		lead: "Sam Rivera",
		updated: "2026-10-12",
		tasks: 9,
		budgetCents: 800000,
	},
	{
		id: "delta",
		code: "PRJ-004",
		name: "Delta documentation",
		description:
			"Document the decisions behind the interface, not only its components.",
		status: "Complete",
		lead: "Avery Chen",
		updated: "2026-10-10",
		tasks: 24,
		budgetCents: 675000,
	},
	{
		id: "ember",
		code: "PRJ-005",
		name: "Ember prototype",
		description:
			"Explore a small idea before committing to a larger implementation.",
		status: "Draft",
		lead: "Taylor Brooks",
		updated: "2026-10-15",
		tasks: 2,
		budgetCents: null,
	},
	{
		id: "field-notes",
		code: "PRJ-006",
		name: "Field notes archive",
		description: "Organize observation notes so the team can find them again.",
		status: "Active",
		lead: "Sam Rivera",
		updated: "2026-10-14",
		tasks: 0,
		budgetCents: 0,
	},
	{
		id: "grove",
		code: "PRJ-007",
		name: "Grove migration",
		description:
			"Move an existing workflow without losing the context people rely on.",
		status: "Paused",
		lead: "Jordan Lee",
		updated: "2026-09-29",
		tasks: 42,
		budgetCents: 1525000,
	},
	{
		id: "harbor",
		code: "PRJ-008",
		name: "Harbor accessibility audit",
		description:
			"Review keyboard access, readable contrast, and understandable feedback.",
		status: "Complete",
		lead: "Taylor Brooks",
		updated: "2026-10-13",
		tasks: 18,
		budgetCents: 475025,
	},
];
const collator = new Intl.Collator("en-US", {
	numeric: true,
	sensitivity: "base",
});

export function selectProjects(
	source: Project[],
	search: TableSearch,
): Project[] {
	const query = search.query.trim().toLocaleLowerCase("en-US");
	return source
		.filter((project) => {
			if (search.status !== "all" && project.status !== search.status)
				return false;
			return [project.name, project.code, project.lead]
				.join(" ")
				.toLocaleLowerCase("en-US")
				.includes(query);
		})
		.sort((first, second) => {
			let compared = 0;
			switch (search.sort) {
				case "name":
					compared = collator.compare(first.name, second.name);
					break;
				case "status":
					compared = collator.compare(first.status, second.status);
					break;
				case "lead":
					compared = collator.compare(first.lead, second.lead);
					break;
				case "updated":
					compared = first.updated.localeCompare(second.updated);
					break;
				case "tasks":
					compared = first.tasks - second.tasks;
					break;
				case "budget":
					// Unset values remain last in both directions; zero is a real amount.
					if (first.budgetCents === null && second.budgetCents !== null)
						return 1;
					if (second.budgetCents === null && first.budgetCents !== null)
						return -1;
					if (first.budgetCents !== null && second.budgetCents !== null)
						compared = first.budgetCents - second.budgetCents;
					break;
			}
			if (search.direction === "desc") compared *= -1;
			if (compared === 0) return collator.compare(first.id, second.id);
			return compared;
		});
}
export function nextSort(
	current: TableSearch,
	column: SortColumn,
): { sort: SortColumn; direction: SortDirection } {
	if (current.sort === column) {
		if (current.direction === "asc") return { sort: column, direction: "desc" };
		return { sort: column, direction: "asc" };
	}
	if (column === "updated") return { sort: column, direction: "desc" };
	return { sort: column, direction: "asc" };
}
export function summarizeProjects(source: Project[]) {
	return source.reduce(
		(total, project) => ({
			tasks: total.tasks + project.tasks,
			budgetCents: total.budgetCents + (project.budgetCents ?? 0),
			unsetBudgets: total.unsetBudgets + Number(project.budgetCents === null),
		}),
		{ tasks: 0, budgetCents: 0, unsetBudgets: 0 },
	);
}
const currency = new Intl.NumberFormat("en-US", {
	style: "currency",
	currency: "USD",
});
const date = new Intl.DateTimeFormat("en-US", {
	month: "short",
	day: "2-digit",
	year: "numeric",
	timeZone: "UTC",
});
export function formatBudget(cents: number): string {
	return currency.format(cents / 100);
}
export function formatProjectDate(isoDate: string): string {
	return date.format(new Date(`${isoDate}T00:00:00Z`));
}
