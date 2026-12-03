import { type FormEvent, useState } from "react";
import { Button } from "../controls/Button";
import { TextInput } from "../controls/TextInput";
import type { AnnounceFeedback } from "../feedback/FeedbackAnnouncements";
import { FeedbackMessage } from "../feedback/FeedbackMessage";
import { useWorkbench } from "../Workbench";

export function InlineFeedbackDemo({
	announce,
}: {
	announce: AnnounceFeedback;
}) {
	const { hydrated } = useWorkbench();
	const [name, setName] = useState("Design workbench");
	const [error, setError] = useState("");
	const [savedName, setSavedName] = useState("");
	function save(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const value = name.trim();
		if (!value) {
			setError("Enter a display name.");
			setSavedName("");
			announce("Display name wasn't saved. Enter a display name.", "assertive");
			document.getElementById("feedback-display-name")?.focus();
			return;
		}
		setName(value);
		setError("");
		setSavedName(value);
		announce(`Display name saved as “${value}” for this demo.`, "polite");
	}
	return (
		<section className="section" aria-labelledby="feedback-inline-heading">
			<h2 id="feedback-inline-heading">A field needs a local answer.</h2>
			<p className="muted reading">
				Keep a field error beside its input. Confirmation of a local action can
				stay beside the action too; neither needs to become a floating
				notification.
			</p>
			<form
				className="feedback-demo"
				data-surface="1"
				noValidate
				onSubmit={save}
				aria-label="Inline feedback example"
			>
				<TextInput
					id="feedback-display-name"
					label="Display name"
					value={name}
					required
					maxLength={60}
					hint="Required. Clear the name and save to try the error."
					error={error}
					announceError={false}
					disabled={!hydrated}
					onChange={(event) => {
						setName(event.target.value);
						setError("");
						setSavedName("");
					}}
				/>
				<div>
					<Button type="submit" disabled={!hydrated}>
						Save display name
					</Button>
				</div>
				{savedName && (
					<FeedbackMessage tone="success" title="Name updated">
						<p>
							Saved “{savedName}” for this demo. This confirmation stays with
							the task.
						</p>
					</FeedbackMessage>
				)}
			</form>
		</section>
	);
}
