import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Button } from "../controls/Button";
import {
	FeedbackAnnouncements,
	useFeedbackAnnouncements,
} from "../feedback/FeedbackAnnouncements";
import { useWorkbench } from "../Workbench";

export function AccessibilityDemo() {
	const { hydrated } = useWorkbench();
	const [expanded, setExpanded] = useState(false);
	const [confirmation, setConfirmation] = useState("No example action yet.");
	const [preferences, setPreferences] = useState({
		motion: "Reading preference…",
		colors: "Reading preference…",
	});
	const { announcement, announce } = useFeedbackAnnouncements();
	useEffect(() => {
		const motion = matchMedia("(prefers-reduced-motion: reduce)");
		const colors = matchMedia("(forced-colors: active)");
		function update() {
			let motionText = "No reduced-motion preference reported";
			let colorText = "Forced colors not active";
			if (motion.matches) motionText = "Reduced motion requested";
			if (colors.matches) colorText = "Forced colors active";
			setPreferences({ motion: motionText, colors: colorText });
		}
		update();
		motion.addEventListener("change", update);
		colors.addEventListener("change", update);
		return () => {
			motion.removeEventListener("change", update);
			colors.removeEventListener("change", update);
		};
	}, []);
	return (
		<section className="section" aria-labelledby="accessibility-demo-heading">
			<h2 id="accessibility-demo-heading">Try it without a pointer.</h2>
			<p className="muted reading">
				Tab into the example. Use Space or Enter on its buttons, follow the
				link, and come back. Focus should remain predictable. Disclosure and
				confirmation are independent; neither opens a modal or moves focus.
			</p>
			<FeedbackAnnouncements announcement={announcement} />
			<section
				className="accessibility-demo"
				aria-label="Keyboard and announcement example"
			>
				<div className="accessibility-actions">
					<Button
						variant="secondary"
						disabled={!hydrated}
						aria-expanded={expanded}
						aria-controls="accessibility-review-details"
						onClick={() => setExpanded((value) => !value)}
					>
						Review details
					</Button>
					<Button
						disabled={!hydrated}
						onClick={() => {
							const message =
								"Example review marked ready. Nothing was sent or persisted.";
							setConfirmation(message);
							announce(message, "polite");
						}}
					>
						Mark example ready
					</Button>
					<Link className="control-link" to="/patterns/forms">
						Open workspace settings
					</Link>
				</div>
				<div id="accessibility-review-details" hidden={!expanded}>
					<h3>Before the review</h3>
					<p>
						Confirm the workspace name and contact details. This content stays
						in DOM order immediately after its controls; hiding it removes it
						from navigation and the accessibility tree.
					</p>
				</div>
				<p data-accessibility-confirmation>{confirmation}</p>
			</section>
			<p className="muted reading">
				The confirmation stays visible and updates an initially empty polite
				channel. Its presentation isn't a second live region. The hidden
				channel's markup is testable here; whether and how it is spoken still
				needs assistive-technology testing.
			</p>
			<dl
				className="accessibility-preferences"
				aria-label="Reported system preferences"
			>
				<div>
					<dt>Motion</dt>
					<dd>{preferences.motion}</dd>
				</div>
				<div>
					<dt>Colors</dt>
					<dd>{preferences.colors}</dd>
				</div>
			</dl>
			<p className="muted reading">
				These read actual browser media queries; they aren't simulation
				switches. Change your system preferences to test them. “No preference
				reported” doesn't tell us someone's needs or whether they use assistive
				technology.
			</p>
		</section>
	);
}
