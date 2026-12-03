import { Link } from "@tanstack/react-router";
import { useId } from "react";
import { reviewBrief } from "../../content/reviewBrief";

export type HierarchyCue = "all" | "type" | "spacing" | "action";

export function ReviewBrief({
	treatment,
	cue = "all",
	boundaries = true,
}: {
	treatment: "flat" | "hierarchy" | "boxed";
	cue?: HierarchyCue;
	boundaries?: boolean;
}) {
	const id = useId();
	const exampleName = {
		flat: "Equal-weight example",
		hierarchy: "Hierarchical example",
		boxed: "Over-boxed example",
	}[treatment];
	let actionVariant = "secondary";
	if (treatment === "hierarchy" && cue !== "action") actionVariant = "primary";
	let boundaryState = "off";
	if (boundaries) boundaryState = "on";
	return (
		<article
			className="review-brief"
			data-treatment={treatment}
			data-muted-cue={cue}
			data-boundaries={boundaryState}
			data-surface="1"
			aria-labelledby={`${id}-title`}
		>
			<div className="review-copy">
				<header className="review-header review-box">
					<p className="review-eyebrow">{reviewBrief.eyebrow}</p>
					<h4 className="review-title" id={`${id}-title`}>
						{reviewBrief.title}
					</h4>
					<p className="review-introduction">{reviewBrief.introduction}</p>
				</header>
				<section
					className="review-group review-box"
					aria-label={`${exampleName}: ${reviewBrief.taskHeading}`}
				>
					<h5 className="review-group-title" id={`${id}-tasks`}>
						{reviewBrief.taskHeading}
					</h5>
					<ul className="review-tasks">
						{reviewBrief.tasks.map((task) => (
							<li className="review-task review-box" key={task.title}>
								<p className="review-task-title">{task.title}</p>
								<p className="review-task-description">{task.text}</p>
							</li>
						))}
					</ul>
				</section>
				<section
					className="review-group review-box"
					aria-label={`${exampleName}: ${reviewBrief.contextHeading}`}
				>
					<h5 className="review-group-title" id={`${id}-context`}>
						{reviewBrief.contextHeading}
					</h5>
					<dl className="review-context">
						{reviewBrief.context.map((item) => (
							<div className="review-context-item review-box" key={item.label}>
								<dt>{item.label}</dt>
								<dd>{item.value}</dd>
							</div>
						))}
					</dl>
				</section>
				<footer className="review-footer review-box">
					<Link
						className="control-button"
						data-variant={actionVariant}
						to="/patterns/forms"
					>
						{reviewBrief.action}
					</Link>
				</footer>
			</div>
		</article>
	);
}
