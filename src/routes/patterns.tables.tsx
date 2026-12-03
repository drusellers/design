import { createFileRoute, Outlet } from "@tanstack/react-router";
import stylesheet from "../styles/tables.css?url";
import { TableSearchSchema } from "../tables/projects";

export const Route = createFileRoute("/patterns/tables")({
	validateSearch: TableSearchSchema,
	head: () => ({
		meta: [{ title: "Data tables — Design" }],
		links: [{ rel: "stylesheet", href: stylesheet }],
	}),
	component: Outlet,
});
