import { useCallback, useState } from "react";
import type { Urgency } from "../../feedback/content";

type Announcement =
	| { kind: "silent" }
	| { kind: Urgency; text: string; sequence: number };
export type AnnounceFeedback = (text: string, urgency: Urgency) => void;

export function useFeedbackAnnouncements() {
	const [announcement, setAnnouncement] = useState<Announcement>({
		kind: "silent",
	});
	const announce = useCallback((text: string, urgency: Urgency) => {
		setAnnouncement((current) => {
			let sequence = 1;
			if (current.kind !== "silent") sequence = current.sequence + 1;
			return { kind: urgency, text, sequence };
		});
	}, []);
	return { announcement, announce };
}

/** Mount empty channels before interaction; reinsert repeated text so it can be re-announced. */
export function FeedbackAnnouncements({
	announcement,
}: {
	announcement: Announcement;
}) {
	return (
		<>
			<div
				className="sr-only"
				role="status"
				aria-atomic="true"
				data-feedback-channel="polite"
			>
				{announcement.kind === "polite" && (
					<span key={announcement.sequence}>{announcement.text}</span>
				)}
			</div>
			<div
				className="sr-only"
				role="alert"
				aria-atomic="true"
				data-feedback-channel="assertive"
			>
				{announcement.kind === "assertive" && (
					<span key={announcement.sequence}>{announcement.text}</span>
				)}
			</div>
		</>
	);
}
