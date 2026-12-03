import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ActionBar } from "../components/controls/ActionBar";
import { Button } from "../components/controls/Button";
import { TextInput } from "../components/controls/TextInput";
import { PageHeading } from "../components/PageHeading";
import { useWorkbench } from "../components/Workbench";

export const Route = createFileRoute("/action-bars")({
	head: () => ({ meta: [{ title: "Action bars — Design" }] }),
	component: ActionBars,
});

function ActionBars() {
	const { hydrated } = useWorkbench();
	const [saved, setSaved] = useState("Field notes");
	const [name, setName] = useState(saved);
	const [result, setResult] = useState("");
	const [pinned, setPinned] = useState(false);
	const dirty = name !== saved;
	return (
		<>
			<PageHeading
				number="05"
				category="Components"
				title="Keep related actions together."
			>
				An action bar is a bar of buttons for one task or object. Make the main
				action clear, keep alternatives quieter, and place the bar near the
				thing it affects.
			</PageHeading>
			<section
				className="section reading"
				aria-labelledby="action-save-heading"
			>
				<h2 id="action-save-heading">One task. One primary action.</h2>
				<p>
					Edit the project name, then save or cancel. These buttons share a
					group and wrap without changing their reading or keyboard order.
				</p>
				<form
					className="action-bar-example-form"
					onSubmit={(event) => {
						event.preventDefault();
						if (!name.trim()) return;
						const next = name.trim();
						setSaved(next);
						setName(next);
						setResult("Project name saved locally.");
					}}
				>
					<TextInput
						id="action-project-name"
						label="Project name"
						value={name}
						required
						onChange={(event) => setName(event.target.value)}
					/>
					<ActionBar label="Project name actions" align="end">
						<Button type="submit" disabled={!hydrated || !dirty}>
							Save changes
						</Button>
						<Button
							variant="secondary"
							disabled={!hydrated || !dirty}
							onClick={() => {
								setName(saved);
								setResult("Changes cancelled.");
							}}
						>
							Cancel
						</Button>
					</ActionBar>
				</form>
				<p role="status">{result}</p>
				<p className="note">
					Local demonstration only. No network request or persistence.
				</p>
			</section>
			<section
				className="section reading"
				aria-labelledby="action-object-heading"
			>
				<h2 id="action-object-heading">
					Equal weight when there is no main action.
				</h2>
				<p>
					These actions affect the project brief, not the name above. Export is
					unavailable because this demo has no document store.
				</p>
				<ActionBar label="Project brief actions">
					<Button
						variant="secondary"
						disabled={!hydrated}
						aria-pressed={pinned}
						onClick={() => setPinned(!pinned)}
					>
						Pin brief
					</Button>
					<Button
						variant="secondary"
						disabled={!hydrated || !pinned}
						onClick={() => setPinned(false)}
					>
						Unpin brief
					</Button>
					<Button variant="secondary" disabled>
						Export brief
					</Button>
				</ActionBar>
				<p>
					{pinned && "Brief pinned."}
					{!pinned && "Brief not pinned."}
				</p>
			</section>
			<section className="section reading">
				<h2>A group, not a toolbar.</h2>
				<ul>
					<li>
						Tab visits each available button; Enter or Space activates it.
						Disabled buttons leave the tab order. No custom arrow-key behavior.
					</li>
					<li>
						Use one primary action per task. Group unrelated or destructive
						actions separately; an action bar does not provide confirmation.
					</li>
					<li>
						Keep labels visible. At narrow widths, buttons wrap rather than
						disappearing into an overflow menu.
					</li>
					<li>
						The bar adds no surface, border, sticky positioning, or automatic
						button styling. Theme and density come from existing control tokens.
					</li>
				</ul>
			</section>
		</>
	);
}
