import { useState } from "react";
import { type BannerScenario, bannerScenarios } from "../../feedback/content";
import { Button } from "../controls/Button";
import { Select } from "../controls/Select";
import type { AnnounceFeedback } from "../feedback/FeedbackAnnouncements";
import { FeedbackMessage } from "../feedback/FeedbackMessage";
import { useWorkbench } from "../Workbench";

export function BannerFeedbackDemo({
	announce,
}: {
	announce: AnnounceFeedback;
}) {
	const { hydrated } = useWorkbench();
	const [scenario, setScenario] = useState(bannerScenarios[1]);
	const [banner, setBanner] = useState<BannerScenario | null>(null);
	const [result, setResult] = useState("No workspace save has been simulated.");
	const blocked = banner?.blocksSaving ?? false;
	function show() {
		setBanner(scenario);
		announce(`${scenario.title}. ${scenario.message}`, scenario.urgency);
	}
	function clear(resolved: boolean) {
		setBanner(null);
		let text = "Informational notice dismissed.";
		if (resolved)
			text = "Demo issue resolved. Workspace saving and sharing are available.";
		announce(text, "polite");
		document.getElementById("feedback-show-banner")?.focus();
	}
	return (
		<section className="section" aria-labelledby="feedback-banner-heading">
			<h2 id="feedback-banner-heading">
				A banner explains the scope of a problem.
			</h2>
			<p className="muted reading">
				This is an isolated workspace example. A reminder can be dismissed; an
				unresolved sharing or access problem stays visible until its demo cause
				is resolved.
			</p>
			<div className="feedback-demo-controls">
				<label htmlFor="feedback-banner-scenario">
					Banner scenario
					<Select
						id="feedback-banner-scenario"
						value={scenario.id}
						disabled={!hydrated}
						onChange={(event) => {
							const next = bannerScenarios.find(
								(item) => item.id === event.target.value,
							);
							if (next) setScenario(next);
						}}
					>
						{bannerScenarios.map((item) => (
							<option value={item.id} key={item.id}>
								{item.title}
							</option>
						))}
					</Select>
				</label>
				<Button
					id="feedback-show-banner"
					variant="secondary"
					disabled={!hydrated}
					onClick={show}
				>
					Show page banner
				</Button>
			</div>
			<section
				className="feedback-demo"
				data-surface="1"
				aria-label="Workspace banner example"
			>
				<h3>Workspace sharing</h3>
				{banner && (
					<FeedbackMessage tone={banner.tone} title={banner.title}>
						<p>{banner.message}</p>
						<div className="feedback-message-actions">
							{banner.dismissible && (
								<Button variant="secondary" onClick={() => clear(false)}>
									Dismiss notice
								</Button>
							)}
							{!banner.dismissible && (
								<Button variant="secondary" onClick={() => clear(true)}>
									Resolve demo issue
								</Button>
							)}
						</div>
					</FeedbackMessage>
				)}
				{!banner && (
					<p className="feedback-secondary">
						No active workspace issue in this example.
					</p>
				)}
				<div>
					<Button
						id="feedback-workspace-save"
						disabled={!hydrated || blocked}
						onClick={() => {
							setResult(
								"Last completed save: workspace saved for this local demo.",
							);
							announce("Workspace saved for this local demo.", "polite");
						}}
					>
						Save workspace
					</Button>
				</div>
				<p className="feedback-secondary">{result}</p>
				{blocked && (
					<p className="feedback-secondary">
						Saving is unavailable because of the read-only condition above.
						Other examples on this page are independent.
					</p>
				)}
			</section>
		</section>
	);
}
