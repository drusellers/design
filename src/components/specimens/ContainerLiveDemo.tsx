import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { reviewBrief } from "../../content/reviewBrief";
import { Button } from "../controls/Button";
import { useWorkbench } from "../Workbench";

const paragraphs = [
	"Before inviting the rest of the team, check that the workspace name and reference code match the project people already know. A clear name helps everyone choose the right place to work, especially when several projects are active at once. Keep internal abbreviations out of the name unless the whole team understands them.",
	"Choose a contact who can answer questions about this workspace. Use an address that is checked regularly, and confirm who will take over when that person is away. These details are shared context, not a substitute for a conversation, but they give a new teammate a useful place to start.",
	"Review the invitation list together before sending it. Give each person the access they need for the work in front of them, and explain what they should do first. If the project changes, return to the workspace settings and update the shared details rather than leaving a second, conflicting set of instructions elsewhere.",
];

export function ContainerLiveDemo() {
	const { hydrated } = useWorkbench();
	const [bounded, setBounded] = useState(true);
	const [guides, setGuides] = useState(true);
	const [widths, setWidths] = useState<number[]>([]);
	const root = useRef<HTMLElement>(null);
	useEffect(() => {
		const element = root.current;
		if (!element) return;
		const boxes = [
			element,
			...element.querySelectorAll("[data-container-box]"),
		];
		function measure() {
			setWidths(
				boxes.map((box) => Math.round(box.getBoundingClientRect().width)),
			);
		}
		measure();
		const observer = new ResizeObserver(measure);
		for (const box of boxes) observer.observe(box);
		return () => observer.disconnect();
	}, []);
	let copyClass = "container-live-copy";
	if (bounded) copyClass += " container-reading";
	let guideState = "off";
	if (guides) guideState = "on";
	return (
		<section className="section" aria-labelledby="container-live-heading">
			<h2 id="container-live-heading">Let the task grow. Not the sentence.</h2>
			<p className="muted reading">
				This is real CSS layout inside the workbench's available content
				pane—not a scaled monitor. The page holds a wider composition; the
				paragraphs keep their own ceiling. Both shrink when their parent gets
				narrower.
			</p>
			<div className="container-live-controls">
				<Button
					variant="secondary"
					disabled={!hydrated}
					aria-pressed={bounded}
					onClick={() => setBounded((value) => !value)}
				>
					Constrain reading width
				</Button>
				<Button
					variant="secondary"
					disabled={!hydrated}
					aria-pressed={guides}
					onClick={() => setGuides((value) => !value)}
				>
					Show container boundaries
				</Button>
			</div>
			<p className="container-fine-print" data-container-readout>
				Available pane {widths[0]} · Page outer {widths[1]} · Reading{" "}
				{widths[2]} CSS px. Measurements are not live announcements.
			</p>
			<section
				className="container-live-window container-screen"
				aria-label="Workspace container example"
				ref={root}
				data-guides={guideState}
			>
				<div
					className="container-page container-live-page"
					data-container-box="page"
				>
					<p className="eyebrow">Workspace review guide / Page</p>
					<article
						className={copyClass}
						data-container-box="reading"
						aria-labelledby="container-review-title"
					>
						<p className="eyebrow">Reading</p>
						<h3 id="container-review-title">{reviewBrief.title}</h3>
						<p>{reviewBrief.introduction}</p>
						{paragraphs.map((paragraph) => (
							<p key={paragraph}>{paragraph}</p>
						))}
						<Link className="control-link" to="/patterns/forms">
							{reviewBrief.action}
						</Link>
					</article>
					<dl className="container-live-context">
						{reviewBrief.context.map((item) => (
							<div key={item.label}>
								<dt>{item.label}</dt>
								<dd>{item.value}</dd>
							</div>
						))}
					</dl>
				</div>
			</section>
			<p className="muted reading">
				Turn the boundaries off: the relationships remain. Remove the reading
				cap: only line length changes, not content or type size. Below the caps,
				containers can be the same width. “Screen” fills its parent—it cannot
				break out of an ancestor's page constraint.
			</p>
		</section>
	);
}
