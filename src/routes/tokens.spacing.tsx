import { createFileRoute } from "@tanstack/react-router";
import { PageHeading } from "../components/PageHeading";
import { SpaceSpecimen } from "../components/specimens/SpaceSpecimen";

export const Route = createFileRoute("/tokens/spacing")({ component: Spacing });

function Spacing() {
	return (
		<>
			<PageHeading number="03" title="Rhythm before decoration.">
				A constrained spacing scale gives us shared units. Semantic roles
				explain where they belong. Density adjusts how closely things sit
				together.
			</PageHeading>
			<SpaceSpecimen />
		</>
	);
}
