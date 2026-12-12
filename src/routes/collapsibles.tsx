import { createFileRoute } from "@tanstack/react-router";
import { PageHeading } from "../components/PageHeading";
import { CollapsiblePlayground } from "../components/specimens/CollapsiblePlayground";
export const Route = createFileRoute("/collapsibles")({
	head: () => ({ meta: [{ title: "Collapsibles — Design" }] }),
	component: Specimens,
});
function Specimens() {
	return (
		<>
			<PageHeading number="01" category="Components" title="Collapsibles">
				Closed and initially open specimens. Toggle either header; edits survive
				closing.
			</PageHeading>
			<CollapsiblePlayground />
		</>
	);
}
