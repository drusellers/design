import { useState } from "react";
import { Button } from "../controls/Button";
import type { AnnounceFeedback } from "../feedback/FeedbackAnnouncements";
import { useWorkbench } from "../Workbench";

export function ToastFeedbackDemo({
	announce,
}: {
	announce: AnnounceFeedback;
}) {
	const { hydrated } = useWorkbench();
	const [visible, setVisible] = useState(false);
	const [lastConfirmation, setLastConfirmation] = useState(
		"No view preference has been saved in this demo.",
	);
	function show() {
		setLastConfirmation("View preference saved for this demo.");
		setVisible(true);
		announce("View preference saved for this demo.", "polite");
	}
	function dismiss() {
		setVisible(false);
		document.getElementById("feedback-show-toast")?.focus();
	}
	return (
		<section className="section" aria-labelledby="feedback-toast-heading">
			<h2 id="feedback-toast-heading">
				A toast confirms; it doesn't carry the only evidence.
			</h2>
			<p className="muted reading">
				The floating confirmation is optional reinforcement. The task also
				retains a visible result. Showing it doesn't move focus, and it has no
				required action or automatic dismissal deadline. In a narrow window it
				stays in document flow rather than covering the next keyboard target.
			</p>
			<div className="feedback-demo" data-surface="1">
				<div>
					<Button
						id="feedback-show-toast"
						variant="secondary"
						disabled={!hydrated}
						onClick={show}
					>
						Show confirmation toast
					</Button>
				</div>
				<p className="feedback-secondary" data-last-confirmation>
					{lastConfirmation}
				</p>
				<p className="feedback-secondary">
					One demo toast at a time. Dismiss it explicitly; the result above
					remains available.
				</p>
			</div>
			{visible && (
				<section className="feedback-toast" aria-label="Confirmation toast">
					<p className="feedback-message-title">
						<strong>View preference saved</strong>
					</p>
					<p>Your local example view is up to date.</p>
					<div>
						<Button
							variant="secondary"
							aria-label="Dismiss confirmation"
							onClick={dismiss}
						>
							Dismiss
						</Button>
					</div>
				</section>
			)}
		</section>
	);
}
