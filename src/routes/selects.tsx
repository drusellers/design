import { createFileRoute } from "@tanstack/react-router";
import { PageHeading } from "../components/PageHeading";
import { CardSelectPlayground } from "../components/specimens/CardSelectPlayground";
export const Route = createFileRoute("/selects")({
	head: () => ({ meta: [{ title: "Selects — Design" }] }),
	component: Specimens,
});
function Specimens() {
	return (
		<>
			<PageHeading number="01" category="Components" title="Selects">
				Native select with rich options where supported. Selection stays local.
			</PageHeading>
			<CardSelectPlayground />
		</>
	);
}
