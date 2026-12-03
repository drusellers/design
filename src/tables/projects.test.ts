import { describe, expect, it } from "vitest";
import {
	formatBudget,
	formatProjectDate,
	nextSort,
	projects,
	selectProjects,
	summarizeProjects,
	TableSearchSchema,
} from "./projects";

const defaults = TableSearchSchema.parse({});

describe("project table transformations", () => {
	it("defaults malformed URL parameters safely", () => {
		expect(
			TableSearchSchema.parse({
				query: 42,
				sort: "unknown",
				direction: "sideways",
				status: "gone",
			}),
		).toEqual(defaults);
		expect(TableSearchSchema.parse({ query: "x".repeat(101) }).query).toBe("");
	});
	it("filters name, code, and lead without case or surrounding-space sensitivity", () => {
		expect(
			selectProjects(projects, { ...defaults, query: " aVeRy " }).map(
				(project) => project.id,
			),
		).toEqual(["atlas", "delta"]);
		expect(
			selectProjects(projects, { ...defaults, query: "PRJ-005" }).map(
				(project) => project.id,
			),
		).toEqual(["ember"]);
		expect(
			selectProjects(projects, { ...defaults, query: "accessibility" }).map(
				(project) => project.id,
			),
		).toEqual(["harbor"]);
	});
	it("combines status and text filters", () => {
		expect(
			selectProjects(projects, {
				...defaults,
				status: "Active",
				query: "Sam",
			}).map((project) => project.id),
		).toEqual(["field-notes"]);
		expect(
			selectProjects(projects, { ...defaults, query: "nothing-matches" }),
		).toEqual([]);
	});
	it("sorts counts numerically, not lexicographically", () => {
		expect(
			selectProjects(projects, {
				...defaults,
				sort: "tasks",
				direction: "asc",
			}).map((project) => project.tasks),
		).toEqual([0, 2, 9, 12, 18, 24, 42, 120]);
	});
	it("sorts budgets with missing amounts last in both directions", () => {
		for (const direction of ["asc", "desc"] satisfies ("asc" | "desc")[]) {
			const rows = selectProjects(projects, {
				...defaults,
				sort: "budget",
				direction,
			});
			expect(rows.at(-1)?.id).toBe("ember");
		}
		expect(
			selectProjects(projects, {
				...defaults,
				sort: "budget",
				direction: "asc",
			})[0].id,
		).toBe("field-notes");
	});
	it("sorts ISO dates chronologically and does not mutate fixtures", () => {
		const order = projects.map((project) => project.id);
		expect(selectProjects(projects, defaults)[0].id).toBe("beacon");
		expect(selectProjects(projects, defaults).at(-1)?.id).toBe("grove");
		expect(projects.map((project) => project.id)).toEqual(order);
	});
	it("has a deterministic tie-break and toggles the active header", () => {
		const search = {
			...defaults,
			sort: "lead",
			direction: "asc",
		} satisfies typeof defaults;
		expect(selectProjects([...projects].reverse(), search)).toEqual(
			selectProjects(projects, search),
		);
		expect(nextSort(defaults, "updated")).toEqual({
			sort: "updated",
			direction: "asc",
		});
		expect(nextSort(defaults, "tasks")).toEqual({
			sort: "tasks",
			direction: "asc",
		});
	});
	it("totals only visible rows and distinguishes unset from zero", () => {
		expect(summarizeProjects(projects)).toEqual({
			tasks: 227,
			budgetCents: 6103475,
			unsetBudgets: 1,
		});
		expect(summarizeProjects([])).toEqual({
			tasks: 0,
			budgetCents: 0,
			unsetBudgets: 0,
		});
		expect(
			summarizeProjects(
				selectProjects(projects, { ...defaults, status: "Active" }),
			).tasks,
		).toBe(132);
	});
	it("formats units explicitly and dates independently of local timezone", () => {
		expect(formatBudget(128450)).toBe("$1,284.50");
		expect(formatBudget(0)).toBe("$0.00");
		expect(formatProjectDate("2026-10-17")).toBe("Oct 17, 2026");
	});
});
