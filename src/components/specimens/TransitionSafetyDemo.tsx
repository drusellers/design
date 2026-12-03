import { useEffect, useRef, useState } from "react";
import {
	continuationStage,
	projectLabelSchema,
} from "../../navigation/transition";
import { projects } from "../../tables/projects";
import { Button } from "../controls/Button";
import { TextInput } from "../controls/TextInput";
import { useWorkbench } from "../Workbench";

type Stage = "editing" | "decision" | "review";

export function TransitionSafetyDemo() {
	const { hydrated } = useWorkbench();
	const [saved, setSaved] = useState(projects[0].name);
	const [draft, setDraft] = useState(saved);
	const [stage, setStage] = useState<Stage>("editing");
	const [error, setError] = useState("");
	const [outcome, setOutcome] = useState("No unsaved changes.");
	const previous = useRef(stage);
	const decision = useRef<HTMLHeadingElement>(null);
	const review = useRef<HTMLHeadingElement>(null);
	useEffect(() => {
		if (previous.current === stage) return;
		previous.current = stage;
		if (stage === "editing")
			document.getElementById("transition-project-label")?.focus();
		if (stage === "decision") decision.current?.focus();
		if (stage === "review") review.current?.focus();
	}, [stage]);
	function saveAndContinue() {
		const result = projectLabelSchema.safeParse(draft);
		if (!result.success) {
			setError(result.error.issues[0]?.message ?? "Check the project label.");
			setStage("editing");
			return;
		}
		setSaved(result.data);
		setDraft(result.data);
		setOutcome("Saved in this demo only. Nothing was sent or published.");
		setStage("review");
	}
	let status = "No unsaved changes.";
	if (draft !== saved) status = "Unsaved changes in this example.";
	return (
		<section className="section" aria-labelledby="transition-safety-heading">
			<h2 id="transition-safety-heading">
				“Next” shouldn't hide a consequence.
			</h2>
			<p className="muted reading">
				Try continuing unchanged, then edit the label and continue again. Ask
				for a decision only when there is something to lose. Continuing here
				leads to a review—not publishing or sending an invitation.
			</p>
			<p className="note reading">
				<strong>Isolated rehearsal:</strong> only this example's Continue action
				checks for edits. Sidebar navigation, browser Back, reload, and closing
				the page are not guarded. No data is sent or persisted. A real
				loss-prevention feature must cover the actual exit paths.
			</p>
			<div className="transition-example" data-surface="1">
				<div hidden={stage !== "editing"}>
					<TextInput
						id="transition-project-label"
						label="Project label"
						value={draft}
						disabled={!hydrated}
						maxLength={80}
						hint="Local example only. The last saved baseline survives a trip to Review and back."
						error={error}
						announceError={false}
						onChange={(event) => {
							setDraft(event.target.value);
							setError("");
						}}
					/>
					<p className="navigation-help" data-transition-status>
						{status}
					</p>
					<Button
						disabled={!hydrated}
						onClick={() => {
							const next = continuationStage(draft, saved);
							if (next === "review")
								setOutcome(
									"No unsaved changes. Nothing was sent or published.",
								);
							setStage(next);
						}}
					>
						Continue to review
					</Button>
				</div>
				<section
					hidden={stage !== "decision"}
					aria-labelledby="transition-decision-heading"
				>
					<h3 id="transition-decision-heading" tabIndex={-1} ref={decision}>
						Your edits haven't been saved.
					</h3>
					<p>
						Choose what happens to the label before reviewing. The saved version
						is “{saved}”. No invitation is sent by any of these choices.
					</p>
					<div className="navigation-actions">
						<Button variant="secondary" onClick={() => setStage("editing")}>
							Keep editing
						</Button>
						<Button onClick={saveAndContinue}>Save locally and continue</Button>
						<Button
							variant="secondary"
							onClick={() => {
								setDraft(saved);
								setError("");
								setOutcome(
									"Unsaved edits discarded. Reviewing the previous local saved label.",
								);
								setStage("review");
							}}
						>
							Discard changes and continue
						</Button>
					</div>
				</section>
				<section
					hidden={stage !== "review"}
					aria-labelledby="transition-review-heading"
				>
					<h3 id="transition-review-heading" tabIndex={-1} ref={review}>
						Review project label
					</h3>
					<p data-reviewed-label>{saved}</p>
					<p className="navigation-help">{outcome}</p>
					<Button variant="secondary" onClick={() => setStage("editing")}>
						Return to editing
					</Button>
				</section>
			</div>
			<p className="muted reading">
				This is about readiness and informed choice, not permission.
				Authorization still belongs at the action boundary. An enabled link, a
				selected tab, or a breadcrumb does not prove that work is saved or that
				someone may publish it.
			</p>
		</section>
	);
}
