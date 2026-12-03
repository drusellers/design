import { useState } from "react";
import { reviewStatuses } from "../../feedback/content";
import { Select } from "../controls/Select";
import type { AnnounceFeedback } from "../feedback/FeedbackAnnouncements";
import { StatusLabel } from "../feedback/StatusLabel";
import { useWorkbench } from "../Workbench";

export function StatusFeedbackDemo({
	announce,
}: {
	announce: AnnounceFeedback;
}) {
	const { hydrated } = useWorkbench();
	const [status, setStatus] = useState(reviewStatuses[0]);
	return (
		<section className="section" aria-labelledby="feedback-status-heading">
			<h2 id="feedback-status-heading">A status belongs to the record.</h2>
			<p className="muted reading">
				“In review” describes a lasting condition, not something to dismiss. The
				label has no live-region role of its own; an intentional status change
				is announced separately.
			</p>
			<label
				className="feedback-status-control"
				htmlFor="feedback-review-status"
			>
				Set review status
				<Select
					id="feedback-review-status"
					value={status.id}
					disabled={!hydrated}
					onChange={(event) => {
						const next = reviewStatuses.find(
							(item) => item.id === event.target.value,
						);
						if (next) {
							setStatus(next);
							announce(
								`Review status changed to ${next.label}. ${next.description}`,
								"polite",
							);
						}
					}}
				>
					{reviewStatuses.map((item) => (
						<option value={item.id} key={item.id}>
							{item.label}
						</option>
					))}
				</Select>
			</label>
			<article className="feedback-record">
				<div>
					<h3>Workspace review</h3>
					<p className="muted">{status.description}</p>
				</div>
				<StatusLabel label={status.label} symbol={status.symbol} />
			</article>
		</section>
	);
}
