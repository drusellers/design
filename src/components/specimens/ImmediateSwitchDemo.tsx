import { useState } from "react";
import { projects } from "../../tables/projects";
import { Switch } from "../controls/Switch";
import type { AnnounceFeedback } from "../feedback/FeedbackAnnouncements";
import { useWorkbench } from "../Workbench";

const examples = projects.slice(0, 4);

export function ImmediateSwitchDemo({
	announce,
}: {
	announce: AnnounceFeedback;
}) {
	const { hydrated } = useWorkbench();
	const [includeCompleted, setIncludeCompleted] = useState(false);
	const visible = examples.filter(
		(project) => includeCompleted || project.status !== "Complete",
	);
	return (
		<section className="section" aria-labelledby="selection-switch-heading">
			<h2 id="selection-switch-heading">
				An on/off setting with an immediate effect.
			</h2>
			<p className="muted reading">
				A switch promises an on/off state, usually applied now. If a boolean is
				only a draft awaiting Save, a checkbox is often clearer. A checkbox can
				also apply immediately—the surrounding task and copy decide the commit
				behavior.
			</p>
			<div className="selection-switch-demo">
				<Switch
					id="selection-include-completed"
					label="Include completed projects"
					hint="Applies immediately to this local list. No Save button and no server request."
					checked={includeCompleted}
					disabled={!hydrated}
					onChange={(event) => {
						const checked = event.target.checked;
						setIncludeCompleted(checked);
						let count = examples.filter(
							(project) => project.status !== "Complete",
						).length;
						if (checked) count = examples.length;
						announce(
							`Project preview updated. ${count} projects shown.`,
							"polite",
						);
					}}
				/>
				<p className="control-hint" data-project-count>
					{visible.length} projects shown in this preview.
				</p>
				<ul className="selection-projects">
					{visible.map((project) => (
						<li key={project.id}>
							<strong>{project.name}</strong>
							<span>{project.status}</span>
						</li>
					))}
				</ul>
			</div>
			<p className="muted reading">
				The label stays “Include completed projects” in both states. Checked
				state, thumb position, and visible On/Off text communicate state without
				renaming the control or relying on color.
			</p>
		</section>
	);
}
