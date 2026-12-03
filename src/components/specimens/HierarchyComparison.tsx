import { useState } from "react";
import { Select } from "../controls/Select";
import { useWorkbench } from "../Workbench";
import { type HierarchyCue, ReviewBrief } from "./ReviewBrief";

const cues: { value: HierarchyCue; label: string; explanation: string }[] = [
	{
		value: "all",
		label: "All cues",
		explanation:
			"Size and weight establish levels; proximity groups related content; one action gets emphasis.",
	},
	{
		value: "type",
		label: "Remove size & weight",
		explanation:
			"The heading structure is unchanged, but equal visual weight makes the levels harder to scan.",
	},
	{
		value: "spacing",
		label: "Flatten spacing",
		explanation:
			"Type still provides a hierarchy, but equal gaps weaken the distinction between items and whole sections.",
	},
	{
		value: "action",
		label: "Quiet the primary action",
		explanation:
			"The destination and link semantics remain intact; a secondary treatment makes the next step less prominent.",
	},
];
export function HierarchyComparison() {
	const [cue, setCue] = useState(cues[0]);
	const { hydrated } = useWorkbench();
	return (
		<section className="section" aria-labelledby="hierarchy-comparison-heading">
			<h2 id="hierarchy-comparison-heading">
				Same words. Different order of attention.
			</h2>
			<p className="muted reading">
				Both specimens contain exactly the same information and keep the same
				semantic reading order. Neither needs a card around every paragraph.
			</p>
			<label className="hierarchy-demo-control" htmlFor="hierarchy-cue">
				Cue to explore in the right-hand specimen
				<Select
					id="hierarchy-cue"
					value={cue.value}
					disabled={!hydrated}
					onChange={(event) => {
						const next = cues.find((item) => item.value === event.target.value);
						if (next) setCue(next);
					}}
				>
					{cues.map((item) => (
						<option key={item.value} value={item.value}>
							{item.label}
						</option>
					))}
				</Select>
			</label>
			<p className="hierarchy-demo-explanation" role="status">
				{cue.explanation}
			</p>
			<div className="hierarchy-comparison">
				<figure>
					<figcaption>
						<h3>Everything gets equal weight</h3>
						<p>
							No clear entry point; equal gaps make relationships harder to see.
						</p>
					</figcaption>
					<ReviewBrief treatment="flat" />
				</figure>
				<figure>
					<figcaption>
						<h3>A deliberate hierarchy</h3>
						<p>
							Purpose first, related tasks together, context quieter, and a
							clear next step.
						</p>
					</figcaption>
					<ReviewBrief treatment="hierarchy" cue={cue.value} />
				</figure>
			</div>
		</section>
	);
}
