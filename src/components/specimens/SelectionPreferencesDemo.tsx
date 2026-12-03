import { type FormEvent, useEffect, useRef, useState } from "react";
import {
	aggregateSelection,
	channelOptions,
	deliveryOptions,
	describePreferences,
	frequencyOptions,
	initialPreferences,
	type PreferenceErrors,
	preferenceDraft,
	preferenceSchema,
	toggleChannel,
} from "../../selection/preferences";
import { Button } from "../controls/Button";
import { Checkbox } from "../controls/Checkbox";
import { RadioGroup } from "../controls/RadioGroup";
import { Select } from "../controls/Select";
import type { AnnounceFeedback } from "../feedback/FeedbackAnnouncements";
import { useWorkbench } from "../Workbench";

export function SelectionPreferencesDemo({
	announce,
}: {
	announce: AnnounceFeedback;
}) {
	const { hydrated } = useWorkbench();
	const [saved, setSaved] = useState(initialPreferences);
	const [draft, setDraft] = useState(() => preferenceDraft(initialPreferences));
	const [errors, setErrors] = useState<PreferenceErrors>({});
	const [attempt, setAttempt] = useState(0);
	const summary = useRef<HTMLElement>(null);
	useEffect(() => {
		if (attempt) summary.current?.focus();
	}, [attempt]);
	const aggregate = aggregateSelection(draft.channels);
	const errorLinks: { label: string; target: string; message: string }[] = [];
	if (errors.channels)
		errorLinks.push({
			label: "Channels",
			target: "selection-channel-email",
			message: errors.channels,
		});
	if (errors.delivery)
		errorLinks.push({
			label: "Delivery timing",
			target: "selection-delivery-immediate",
			message: errors.delivery,
		});
	if (errors.frequency)
		errorLinks.push({
			label: "Digest frequency",
			target: "selection-frequency",
			message: errors.frequency,
		});
	let channelDescription = "selection-channels-hint";
	if (errors.channels) channelDescription += " selection-channels-error";
	let frequencyDescription = "selection-frequency-hint";
	if (errors.frequency) frequencyDescription += " selection-frequency-error";
	function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const result = preferenceSchema.safeParse(draft);
		if (!result.success) {
			const next: PreferenceErrors = {};
			for (const issue of result.error.issues) {
				if (issue.path[0] === "channels" && !next.channels)
					next.channels = issue.message;
				if (issue.path[0] === "delivery" && !next.delivery)
					next.delivery = issue.message;
				if (issue.path[0] === "frequency" && !next.frequency)
					next.frequency = issue.message;
			}
			setErrors(next);
			setAttempt((value) => value + 1);
			return;
		}
		setSaved(result.data);
		setDraft(preferenceDraft(result.data));
		setErrors({});
		announce(
			"Preferences saved for this demo only. Nothing was sent or persisted.",
			"polite",
		);
	}
	return (
		<section className="section" aria-labelledby="selection-form-heading">
			<h2 id="selection-form-heading">
				Several channels. One delivery timing.
			</h2>
			<p className="muted reading">
				Checkboxes select any combination; the radio group selects one timing. A
				select handles the digest frequency. These choices are staged until
				Save. The preloaded example is Email / Digest / Weekly; that is why
				Digest starts selected.
			</p>
			<form
				className="selection-form"
				aria-label="Notification preference example"
				noValidate
				onSubmit={submit}
			>
				{errorLinks.length > 0 && (
					<section
						className="selection-error-summary"
						key={attempt}
						aria-labelledby="selection-errors-heading"
						tabIndex={-1}
						ref={summary}
					>
						<h3 id="selection-errors-heading">Check your selections</h3>
						<ul>
							{errorLinks.map((item) => (
								<li key={item.target}>
									<a
										className="control-link"
										href={`#${item.target}`}
										onClick={(event) => {
											event.preventDefault();
											document.getElementById(item.target)?.focus();
										}}
									>
										{item.label}: {item.message}
									</a>
								</li>
							))}
						</ul>
					</section>
				)}
				<fieldset
					className="choice-group"
					aria-describedby={channelDescription}
					aria-invalid={Boolean(errors.channels)}
				>
					<legend>Notification channels (choose at least one)</legend>
					<p className="control-hint" id="selection-channels-hint">
						Select all applies to the three available channels. Mixed means some
						are selected; it isn't a third submitted answer.
					</p>
					<Checkbox
						id="selection-channels-all"
						label="Select all available channels"
						checked={aggregate === "all"}
						indeterminate={aggregate === "some"}
						disabled={!hydrated}
						describedBy={channelDescription}
						invalid={Boolean(errors.channels)}
						onChange={(event) => {
							let channels = channelOptions.map((option) => option.value);
							if (!event.target.checked) channels = [];
							setDraft((current) => ({ ...current, channels }));
							setErrors((current) => ({ ...current, channels: undefined }));
						}}
					/>
					<div className="choice-options">
						{channelOptions.map((option) => (
							<Checkbox
								id={`selection-channel-${option.value}`}
								key={option.value}
								name="channels"
								value={option.value}
								label={option.label}
								hint={option.hint}
								checked={draft.channels.includes(option.value)}
								disabled={!hydrated}
								describedBy={channelDescription}
								invalid={Boolean(errors.channels)}
								onChange={(event) => {
									const checked = event.target.checked;
									setDraft((current) => ({
										...current,
										channels: toggleChannel(
											current.channels,
											option.value,
											checked,
										),
									}));
									setErrors((current) => ({ ...current, channels: undefined }));
								}}
							/>
						))}
						<Checkbox
							id="selection-channel-sms"
							name="channels"
							value="sms"
							label="SMS"
							hint="Unavailable in this example: no phone number is configured."
							checked={false}
							disabled
							onChange={() => {}}
						/>
					</div>
					{errors.channels && (
						<p className="control-error" id="selection-channels-error">
							Error: {errors.channels}
						</p>
					)}
				</fieldset>
				<RadioGroup
					id="selection-delivery"
					name="delivery"
					legend="Delivery timing (choose one)"
					value={draft.delivery}
					options={deliveryOptions}
					required
					disabled={!hydrated}
					hint="Tab enters the group at its selected radio; arrow keys move and select within the native group."
					error={errors.delivery}
					onChange={(value) => {
						setDraft((current) => ({ ...current, delivery: value }));
						setErrors((current) => ({
							...current,
							delivery: undefined,
							frequency: undefined,
						}));
					}}
				/>
				<div className="control-field" hidden={draft.delivery !== "digest"}>
					<label htmlFor="selection-frequency">Digest frequency</label>
					<Select
						id="selection-frequency"
						name="frequency"
						value={draft.frequency}
						disabled={!hydrated || draft.delivery !== "digest"}
						aria-describedby={frequencyDescription}
						aria-invalid={Boolean(errors.frequency)}
						onChange={(event) => {
							const frequency = event.target.value;
							setDraft((current) => ({ ...current, frequency }));
							setErrors((current) => ({ ...current, frequency: undefined }));
						}}
					>
						{frequencyOptions.map((option) => (
							<option key={option.value} value={option.value}>
								{option.label}
							</option>
						))}
					</Select>
					<p className="control-hint" id="selection-frequency-hint">
						Only relevant to digests. When hidden, this field is disabled and
						isn't submitted; the saved value normalizes to null.
					</p>
					{errors.frequency && (
						<p className="control-error" id="selection-frequency-error">
							Error: {errors.frequency}
						</p>
					)}
				</div>
				<div className="selection-actions">
					<Button type="submit" disabled={!hydrated}>
						Save preferences
					</Button>
					<Button
						variant="secondary"
						disabled={!hydrated}
						onClick={() => {
							setDraft(preferenceDraft(saved));
							setErrors({});
							announce(
								"Restored the last local preference baseline.",
								"polite",
							);
						}}
					>
						Cancel changes
					</Button>
				</div>
				<p className="selection-saved" data-saved-preferences>
					Saved example: {describePreferences(saved)}
				</p>
				<p className="control-hint">
					All saves are immediate local simulations, not network or storage
					operations. Cancel restores the last successful local save. Changing a
					choice doesn't navigate, submit, or silently change the saved
					baseline.
				</p>
				<Button
					variant="secondary"
					disabled={!hydrated}
					onClick={() => {
						setDraft((current) => ({ ...current, delivery: "" }));
						setErrors((current) => ({
							...current,
							delivery: undefined,
							frequency: undefined,
						}));
					}}
				>
					Clear timing for validation demo
				</Button>
			</form>
		</section>
	);
}
