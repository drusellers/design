import { useId, useState } from "react";
import { Collapsible } from "../controls/Collapsible";
import { TextInput } from "../controls/TextInput";

export function CollapsiblePlayground() {
	const id = useId();
	const [note, setNote] = useState("Ready for review");
	return (
		<section className="section" aria-labelledby={`${id}-heading`}>
			<h2 id={`${id}-heading`}>Reveal the details when they’re needed.</h2>
			<p className="muted reading">
				Click the header, or focus it and press Enter or Space. Each area opens
				independently; closing one keeps its contents and edits intact.
			</p>
			<div className="control-playgrounds">
				<Collapsible summary="Project details">
					<p>Prototype notes and project details for the upcoming review.</p>
					<ul>
						<li>Owner: Design team</li>
						<li>Next step: Review the prototype</li>
					</ul>
					<TextInput
						id={`${id}-note`}
						label="Project note"
						value={note}
						onChange={(event) => setNote(event.target.value)}
					/>
					<a className="control-link" href="/patterns/forms">
						Explore the complete form pattern →
					</a>
				</Collapsible>
				<Collapsible summary="Review checklist" open>
					<p>This example starts open. Close it to tuck the checklist away.</p>
					<ul>
						<li>Make the next action clear.</li>
						<li>
							Keep essential instructions visible outside a collapsed area.
						</li>
						<li>Check keyboard access and narrow layouts.</li>
					</ul>
				</Collapsible>
			</div>
		</section>
	);
}
