import type { ReactNode } from "react";
import { type FeedbackTone, toneLabels } from "../../feedback/content";

/** Presentation only: meaning and live-announcement urgency are separate decisions. */
export function FeedbackMessage({
	tone,
	title,
	children,
}: {
	tone: FeedbackTone;
	title: string;
	children: ReactNode;
}) {
	const definition = toneLabels[tone];
	return (
		<div className="feedback-message" data-feedback-tone={tone}>
			<span className="feedback-symbol" aria-hidden="true">
				{definition.symbol}
			</span>
			<div className="feedback-message-copy">
				<p className="feedback-message-title">
					<strong>
						{definition.label}: {title}
					</strong>
				</p>
				<div>{children}</div>
			</div>
		</div>
	);
}
