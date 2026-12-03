import { type FormEvent, useEffect, useRef, useState } from "react";
import {
	initialSettings,
	type SettingsErrors,
	type SettingsField,
	settingsEqual,
	settingsFields,
	validateSettings,
	type WorkspaceSettings,
} from "../../forms/workspaceSettings";
import { Button } from "../controls/Button";
import { Select } from "../controls/Select";
import { TextInput } from "../controls/TextInput";
import { useWorkbench } from "../Workbench";

type SaveResult = "success" | "failure";
type Feedback =
	| { kind: "idle" }
	| { kind: "saving"; submitted: WorkspaceSettings; result: SaveResult }
	| { kind: "saved" }
	| { kind: "failed" }
	| { kind: "cancelled" };

export function SettingsForm() {
	const { hydrated } = useWorkbench();
	const [draft, setDraft] = useState(initialSettings);
	const [saved, setSaved] = useState(initialSettings);
	const [errors, setErrors] = useState<SettingsErrors>({});
	const [feedback, setFeedback] = useState<Feedback>({ kind: "idle" });
	const [saveResult, setSaveResult] = useState<SaveResult>("success");
	const [validationAttempt, setValidationAttempt] = useState(0);
	const summaryRef = useRef<HTMLElement>(null);
	const dirty = !settingsEqual(draft, saved);
	const busy = feedback.kind === "saving";
	const errorFields = settingsFields.filter((field) => errors[field.name]);
	const disabled = !hydrated || busy;

	useEffect(() => {
		if (validationAttempt > 0) summaryRef.current?.focus();
	}, [validationAttempt]);

	useEffect(() => {
		if (feedback.kind !== "saving") return;
		const { submitted, result } = feedback;
		const timer = setTimeout(() => {
			if (result === "failure") {
				setFeedback({ kind: "failed" });
				return;
			}
			setSaved(submitted);
			setDraft(submitted);
			setFeedback({ kind: "saved" });
		}, 800);
		return () => clearTimeout(timer);
	}, [feedback]);

	function change(field: SettingsField, value: string) {
		if (busy) return;
		setDraft((current) => ({ ...current, [field]: value }));
		setErrors((current) => ({ ...current, [field]: undefined }));
		setFeedback({ kind: "idle" });
	}
	function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		if (busy || !dirty) return;
		const result = validateSettings(draft);
		if (result.kind === "invalid") {
			setErrors(result.errors);
			setFeedback({ kind: "idle" });
			setValidationAttempt((attempt) => attempt + 1);
			return;
		}
		setErrors({});
		setFeedback({
			kind: "saving",
			submitted: result.values,
			result: saveResult,
		});
	}
	function cancel() {
		setDraft(saved);
		setErrors({});
		setFeedback({ kind: "cancelled" });
	}
	let status = "No unsaved changes.";
	if (dirty) status = "You have unsaved changes.";
	if (feedback.kind === "saving") status = "Saving settings…";
	if (feedback.kind === "saved")
		status = "Settings saved for this demo. No unsaved changes.";
	if (feedback.kind === "cancelled")
		status = "Changes discarded. Restored the last saved settings.";
	let summaryTitle = "Check these fields";
	if (errorFields.length === 1) summaryTitle = "Check this field";

	return (
		<div className="forms-exploration">
			<div className="forms-demo-toolbar">
				<label htmlFor="settings-save-result">
					Simulated save result
					<Select
						id="settings-save-result"
						value={saveResult}
						disabled={disabled}
						onChange={(event) => {
							if (
								event.target.value === "success" ||
								event.target.value === "failure"
							)
								setSaveResult(event.target.value);
						}}
					>
						<option value="success">Success</option>
						<option value="failure">Failure — preserve edits</option>
					</Select>
				</label>
				<p className="muted">
					800ms local simulation. No data is sent or persisted.
				</p>
			</div>
			<div className="forms-composition">
				<form
					className="settings-form"
					data-surface="1"
					noValidate
					aria-labelledby="workspace-settings-heading"
					aria-describedby="workspace-settings-description"
					onSubmit={submit}
				>
					<header className="forms-header">
						<p className="eyebrow">Settings / Workspace</p>
						<h2 id="workspace-settings-heading">Workspace settings</h2>
						<p id="workspace-settings-description" className="forms-secondary">
							Required unless marked optional. Changes apply only when you save.
						</p>
					</header>
					{errorFields.length > 0 && (
						<section
							className="forms-error-summary"
							ref={summaryRef}
							tabIndex={-1}
							role="alert"
							aria-labelledby="settings-errors-heading"
						>
							<h3 id="settings-errors-heading">{summaryTitle}</h3>
							<p>Your changes haven't been saved.</p>
							<ul>
								{errorFields.map((field) => (
									<li key={field.name}>
										<a
											className="control-link"
											href={`#${field.id}`}
											onClick={() => document.getElementById(field.id)?.focus()}
										>
											{field.label}: {errors[field.name]}
										</a>
									</li>
								))}
							</ul>
						</section>
					)}
					{feedback.kind === "failed" && (
						<section
							className="forms-error-summary"
							role="alert"
							aria-label="Save failed"
						>
							<h3>Couldn't save these settings.</h3>
							<p>
								Nothing was saved. Your edits are still here. Choose a
								successful simulated result and try Save changes again.
							</p>
						</section>
					)}
					<fieldset className="forms-group" disabled={disabled}>
						<legend>Workspace details</legend>
						<p className="forms-group-description">
							The shared identity people recognize.
						</p>
						<div className="forms-fields">
							<TextInput
								id="settings-workspace-name"
								name="workspaceName"
								label="Workspace name"
								value={draft.workspaceName}
								required
								hint="Use a recognizable name, up to 60 characters."
								error={errors.workspaceName}
								announceError={false}
								onChange={(event) =>
									change("workspaceName", event.target.value)
								}
							/>
							<TextInput
								id="settings-reference-code"
								name="referenceCode"
								label="Reference code (optional)"
								value={draft.referenceCode}
								hint="Up to 20 uppercase letters, numbers, or hyphens. Leave blank if you don't use one."
								error={errors.referenceCode}
								announceError={false}
								onChange={(event) =>
									change("referenceCode", event.target.value)
								}
							/>
						</div>
					</fieldset>
					<fieldset className="forms-group" disabled={disabled}>
						<legend>Contact details</legend>
						<p className="forms-group-description">
							Who to contact about this workspace. No messages are sent by this
							demo.
						</p>
						<div className="forms-fields">
							<TextInput
								id="settings-contact-name"
								name="contactName"
								label="Contact name"
								autoComplete="name"
								value={draft.contactName}
								required
								hint="Use the name you'd like other people to see."
								error={errors.contactName}
								announceError={false}
								onChange={(event) => change("contactName", event.target.value)}
							/>
							<TextInput
								id="settings-contact-email"
								name="contactEmail"
								type="email"
								label="Contact email"
								autoComplete="email"
								value={draft.contactEmail}
								required
								hint="For example, hello@example.com."
								error={errors.contactEmail}
								announceError={false}
								onChange={(event) => change("contactEmail", event.target.value)}
							/>
						</div>
					</fieldset>
					<footer className="forms-footer">
						<p className="forms-status" role="status">
							{status}
						</p>
						<div className="control-actions">
							<Button
								type="submit"
								disabled={!hydrated || !dirty}
								busy={busy}
								busyLabel="Saving changes…"
							>
								Save changes
							</Button>
							<Button
								variant="secondary"
								disabled={disabled || !dirty}
								onClick={cancel}
							>
								Cancel changes
							</Button>
						</div>
						<p className="forms-secondary">
							Cancel restores the last saved values—not necessarily the initial
							example. Reloading or leaving this page resets the demo.
						</p>
					</footer>
				</form>
				<aside className="forms-annotations" aria-label="Form design notes">
					<section>
						<p className="eyebrow">01 / Purpose</p>
						<h3>Start with the task.</h3>
						<p>
							Give the form a clear purpose and explain when changes take
							effect. This is explicit save, not autosave.
						</p>
					</section>
					<section>
						<p className="eyebrow">02 / Grouping</p>
						<h3>Group by meaning.</h3>
						<p>
							Fieldsets and legends express relationships. A divider separates
							tasks without wrapping every field in another card.
						</p>
					</section>
					<section>
						<p className="eyebrow">03 / Hierarchy</p>
						<h3>One clear commitment.</h3>
						<p>
							Save is the primary action. Cancel is secondary and precisely
							names what it discards. Both stay near the form.
						</p>
					</section>
					<section>
						<p className="eyebrow">04 / Recovery</p>
						<h3>Preserve the work.</h3>
						<p>
							A field error points to what needs fixing. A save failure keeps
							every edit. Neither should force someone to start again.
						</p>
					</section>
				</aside>
			</div>
		</div>
	);
}
