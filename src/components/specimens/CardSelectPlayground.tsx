import { useEffect, useId, useState } from "react";
import { Select } from "../controls/Select";

const workspaces = [
	{
		id: "studio",
		name: "Design studio",
		detail: "Shared explorations, prototypes, and design reviews.",
		meta: "8 members · Team workspace",
	},
	{
		id: "engineering",
		name: "Engineering",
		detail: "Implementation notes and release planning.",
		meta: "12 members · Team workspace",
	},
	{
		id: "personal",
		name: "Personal notebook",
		detail: "A private place for ideas that are still taking shape.",
		meta: "Only you · Private workspace",
	},
];

export function CardSelectPlayground() {
	const id = useId();
	const [richOptions, setRichOptions] = useState(false);

	useEffect(() => {
		setRichOptions(CSS.supports("appearance", "base-select"));
	}, []);

	return (
		<section className="section" aria-labelledby={`${id}-heading`}>
			<h2 id={`${id}-heading`}>A real select, with cards inside.</h2>
			<p className="muted reading">
				Open the workspace picker to see a title, description, and membership
				inside each option. This uses the browser’s customizable select—not a
				JavaScript listbox. Selection stays local to this example.
			</p>
			<div className="control-field container-reading">
				<label htmlFor={`${id}-workspace`}>Workspace</label>
				<Select
					id={`${id}-workspace`}
					name="workspace"
					className="control-card-select"
					defaultValue="studio"
					aria-describedby={`${id}-hint`}
				>
					{workspaces.map((workspace) => {
						const label = `${workspace.name} — ${workspace.detail} ${workspace.meta}`;
						if (!richOptions) {
							return (
								<option key={workspace.id} value={workspace.id} label={label}>
									{label}
								</option>
							);
						}
						return (
							<option
								key={workspace.id}
								value={workspace.id}
								aria-label={label}
							>
								<span className="select-option-card">
									<span className="select-option-title">{workspace.name}</span>
									<span>{workspace.detail}</span>
									<span className="select-option-meta">{workspace.meta}</span>
								</span>
							</option>
						);
					})}
				</Select>
				<p id={`${id}-hint`} className="control-hint">
					Rich options require support for <code>appearance: base-select</code>.
					Other browsers keep a standard native select with the same information
					in plain text. Use the usual native select keyboard controls. Options
					contain no links or buttons.
				</p>
			</div>
		</section>
	);
}
