import { createFileRoute } from "@tanstack/react-router";
import { PageHeading } from "../components/PageHeading";
import { TypeSpecimen } from "../components/specimens/TypeSpecimen";

export const Route = createFileRoute("/tokens/typography/")({
	component: Typography,
});

function Typography() {
	return (
		<>
			<PageHeading number="02" title="Give every kind of text a job.">
				Start with the job, then shape the text with size, weight, and spacing.
				Six semantic roles hold the system together; a reading specimen brings
				these choices back into context. Font faces come later.
			</PageHeading>
			<TypeSpecimen />
		</>
	);
}
