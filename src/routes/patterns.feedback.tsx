import tokens from "virtual:token-catalog";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
	FeedbackAnnouncements,
	useFeedbackAnnouncements,
} from "../components/feedback/FeedbackAnnouncements";
import { FeedbackMessage } from "../components/feedback/FeedbackMessage";
import { PageHeading } from "../components/PageHeading";
import { BannerFeedbackDemo } from "../components/specimens/BannerFeedbackDemo";
import { EmptyFeedbackDemo } from "../components/specimens/EmptyFeedbackDemo";
import { InlineFeedbackDemo } from "../components/specimens/InlineFeedbackDemo";
import { StatusFeedbackDemo } from "../components/specimens/StatusFeedbackDemo";
import { ToastFeedbackDemo } from "../components/specimens/ToastFeedbackDemo";
import { type FeedbackTone, feedbackPlacements } from "../feedback/content";
import stylesheet from "../styles/feedback.css?url";

export const Route = createFileRoute("/patterns/feedback")({
	head: () => ({
		meta: [{ title: "Feedback & status — Design" }],
		links: [{ rel: "stylesheet", href: stylesheet }],
	}),
	component: Feedback,
});
const meanings: {
	tone: FeedbackTone;
	title: string;
	text: string;
	colorRole: string;
}[] = [
	{
		tone: "info",
		colorRole: "Blue · orient, don’t alarm",
		title: "Useful context",
		text: "Something to know. It doesn't necessarily require an action.",
	},
	{
		tone: "success",
		colorRole: "Green · confirm an outcome",
		title: "An outcome is confirmed",
		text: "Say what actually completed. Don't imply a server save when nothing was sent.",
	},
	{
		tone: "warning",
		colorRole: "Amber · prevent a problem",
		title: "A condition deserves attention",
		text: "Explain the consequence and what someone can do before a problem gets worse.",
	},
	{
		tone: "error",
		colorRole: "Red · danger or failure",
		title: "Something didn't work",
		text: "Name what failed, preserve the work, and offer a relevant recovery step.",
	},
];
const vocabulary = tokens.filter(
	(token) => token.selector === ":root" && token.group === "Feedback / Role",
);

function Feedback() {
	const { announcement, announce } = useFeedbackAnnouncements();
	return (
		<>
			<FeedbackAnnouncements announcement={announcement} />
			<PageHeading
				number="04"
				category="Patterns"
				title="Say what happened. Keep the next step clear."
			>
				Feedback explains the result of an action or a condition that matters
				now. Status describes something that remains true. Choose the scope,
				urgency, and lifetime before choosing a color or a container.
			</PageHeading>
			<section className="section" aria-labelledby="feedback-placement-heading">
				<h2 id="feedback-placement-heading">
					Put the message where it belongs.
				</h2>
				<section
					className="feedback-table-scroll"
					aria-label="Scrollable feedback placement guide"
					// biome-ignore lint/a11y/noNoninteractiveTabindex: The wide reference needs keyboard scrolling on narrow screens.
					tabIndex={0}
				>
					<table className="feedback-table">
						<caption className="sr-only">Feedback placement guide</caption>
						<thead>
							<tr>
								<th scope="col">Pattern</th>
								<th scope="col">Scope</th>
								<th scope="col">How long it stays</th>
								<th scope="col">Announcement</th>
							</tr>
						</thead>
						<tbody>
							{feedbackPlacements.map((item) => (
								<tr key={item.pattern}>
									<th scope="row">{item.pattern}</th>
									<td>{item.scope}</td>
									<td>{item.persistence}</td>
									<td>{item.announcement}</td>
								</tr>
							))}
						</tbody>
					</table>
				</section>
				<p className="note">
					<strong>Meaning isn't interruption.</strong> An error color doesn't
					automatically justify <code>role="alert"</code>. A persistent label
					doesn't need <code>role="status"</code>. Reserve assertive
					announcements for conditions that genuinely need immediate attention.
				</p>
			</section>
			<section className="section" aria-labelledby="feedback-meaning-heading">
				<h2 id="feedback-meaning-heading">Alert cards: color has a job.</h2>
				<p className="muted reading">
					Information orients. Success confirms. Warning asks for attention
					before harm. Danger marks risk or failure; this system calls its token
					role “error.” These are semantic roles, not brand colors or levels of
					decoration. The hues below describe the provisional neutral themes;
					Solarized remaps the same roles to its own palette.
				</p>
				<div className="feedback-meaning-grid">
					{meanings.map((item) => (
						<FeedbackMessage
							key={item.tone}
							tone={item.tone}
							title={item.title}
						>
							<p className="feedback-color-role">{item.colorRole}</p>
							<p>{item.text}</p>
							<dl className="feedback-color-parts">
								<div>
									<dt>Background</dt>
									<dd>
										<code>--feedback-{item.tone}-bg</code>
									</dd>
								</div>
								<div>
									<dt>Text &amp; symbol</dt>
									<dd>
										<code>--feedback-{item.tone}-fg</code>
									</dd>
								</div>
								<div>
									<dt>Boundary</dt>
									<dd>
										<code>--feedback-{item.tone}-border</code>
									</dd>
								</div>
							</dl>
						</FeedbackMessage>
					))}
				</div>
			</section>
			<aside className="note feedback-demo-note">
				<strong>Color reinforces meaning; it never supplies it alone.</strong> A
				quiet tint groups the message, readable text and a symbol identify its
				meaning, and the boundary separates it from the surrounding task.
				Neutral is for ordinary status—not everything needs an alert color.
				Danger messaging is not a destructive-action button style. These static
				cards are not live regions and do not announce on page load.
			</aside>
			<aside className="note feedback-demo-note">
				<strong>Independent local examples.</strong> No data is sent or
				persisted. A banner's restrictions affect only its own workspace
				example. The live examples share one polite and one assertive
				announcement channel; visual containers do not each shout their
				contents.
			</aside>
			<InlineFeedbackDemo announce={announce} />
			<BannerFeedbackDemo announce={announce} />
			<ToastFeedbackDemo announce={announce} />
			<StatusFeedbackDemo announce={announce} />
			<EmptyFeedbackDemo announce={announce} />
			<section className="section reading">
				<h2>Helpful feedback doesn't steal the task.</h2>
				<ul className="feedback-rules">
					<li>Say what happened, what it means, and what to do next.</li>
					<li>
						Keep essential or unresolved information in context, not only in a
						disappearing toast.
					</li>
					<li>
						Don't move focus to a routine confirmation. When a focused dismissal
						removes content, restore focus to a sensible control.
					</li>
					<li>
						Use persistent, initially empty live regions for dynamic
						announcements. Don't wrap the whole page in one.
					</li>
					<li>
						Don't announce loading every animation frame or turn every status
						badge into a live region.
					</li>
					<li>
						Acknowledge the actual outcome. “Queued,” “saved locally,” and
						“saved to the server” are different claims.
					</li>
				</ul>
				<p className="muted">
					This is a small teaching pattern, not a global notification queue.
					Toasts are manually dismissed, there is no animation or time-limited
					recovery action, and all examples reset on navigation or reload.
				</p>
				<Link className="control-link" to="/patterns/forms">
					See feedback in a complete form →
				</Link>
			</section>
			<section className="section">
				<h2>The intent belongs in the tokens.</h2>
				<p className="muted reading">
					Feedback roles pair readable foregrounds with intent-specific
					backgrounds in each theme. Later color choices can change those
					mappings without deciding the message's urgency, scope, or behavior.
				</p>
				<details className="feedback-vocabulary">
					<summary>
						Inspect feedback token roles ({vocabulary.length} defaults)
					</summary>
					<dl>
						{vocabulary.map((token) => (
							<div key={token.id}>
								<dt>
									<code>{token.name}</code>
								</dt>
								<dd>
									<code>{token.value}</code>
								</dd>
							</div>
						))}
					</dl>
				</details>
			</section>
		</>
	);
}
