import { useState } from "react";
import { Button } from "../controls/Button";
import { useWorkbench } from "../Workbench";
import { ReviewBrief } from "./ReviewBrief";

export function CardOveruseComparison() {
	const { hydrated } = useWorkbench();
	const [boundaries, setBoundaries] = useState(true);
	const toggleLabel = "Hide unnecessary box outlines";
	let explanation =
		"The left specimen gives the header, groups, items, metadata, and action their own competing containers.";
	if (!boundaries) {
		explanation =
			"The outlines and shadows are hidden on the left, but its equal type, padding, and gaps remain. Removing boxes alone doesn't establish hierarchy.";
	}
	return (
		<section
			className="section"
			aria-labelledby="card-overuse-comparison-heading"
		>
			<h2 id="card-overuse-comparison-heading">
				A boundary around everything explains very little.
			</h2>
			<p className="muted reading">
				The words, destination, and semantic reading order are identical. The
				specimen frame is shared; the nested decoration is not.
			</p>
			<div className="hierarchy-demo-toolbar">
				<Button
					variant="secondary"
					aria-pressed={!boundaries}
					disabled={!hydrated}
					onClick={() => setBoundaries((current) => !current)}
				>
					{toggleLabel}
				</Button>
			</div>
			<p className="hierarchy-demo-explanation" role="status">
				{explanation}
			</p>
			<div className="hierarchy-comparison">
				<figure>
					<figcaption>
						<h3>A card around everything</h3>
						<p>
							Every fragment appears independent, even when the information
							belongs together.
						</p>
					</figcaption>
					<ReviewBrief treatment="boxed" boundaries={boundaries} />
				</figure>
				<figure>
					<figcaption>
						<h3>Group by meaning</h3>
						<p>
							Size, space, and emphasis express the relationships before another
							box is added.
						</p>
					</figcaption>
					<ReviewBrief treatment="hierarchy" />
				</figure>
			</div>
		</section>
	);
}
