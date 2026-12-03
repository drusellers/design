import { Link } from "@tanstack/react-router";
import { type FormEvent, useEffect, useRef, useState } from "react";
import { Button } from "../controls/Button";
import { TextInput } from "../controls/TextInput";
import { useWorkbench } from "../Workbench";

type SaveState =
	| { kind: "idle" }
	| { kind: "saving"; name: string }
	| { kind: "saved"; name: string };

export function ControlPlayground({ theme }: { theme: "light" | "dark" }) {
	const { hydrated } = useWorkbench();
	const [name, setName] = useState("Project notes");
	const [error, setError] = useState("");
	const [state, setState] = useState<SaveState>({ kind: "idle" });
	const formRef = useRef<HTMLFormElement>(null);
	const busy = state.kind === "saving";
	const inputId = `project-name-${theme}`;
	useEffect(() => {
		if (state.kind !== "saving") return;
		const savedName = state.name;
		const timeout = setTimeout(
			() => setState({ kind: "saved", name: savedName }),
			800,
		);
		return () => clearTimeout(timeout);
	}, [state]);

	function save(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		if (busy) return;
		const trimmed = name.trim();
		if (!trimmed) {
			setError("Enter a project name.");
			setState({ kind: "idle" });
			formRef.current?.querySelector("input")?.focus();
			return;
		}
		setError("");
		setState({ kind: "saving", name: trimmed });
	}
	function reset() {
		setName("Project notes");
		setError("");
		setState({ kind: "idle" });
	}
	let message = "Nothing saved yet. This demo only changes local state.";
	if (state.kind === "saving") message = "Saving a local demo draft…";
	if (state.kind === "saved")
		message = `Saved “${state.name}” locally for this demo.`;
	let title = "Light mode";
	if (theme === "dark") title = "Dark mode";

	return (
		<article
			className="control-playground"
			data-theme={theme}
			data-surface="1"
			aria-label={`${title} controls`}
		>
			<h3>{title}</h3>
			<form
				ref={formRef}
				noValidate
				onSubmit={save}
				className="control-demo-form"
			>
				<TextInput
					id={inputId}
					name="projectName"
					label="Project name"
					value={name}
					required
					hint="Required. A short name you can recognize later."
					error={error}
					disabled={!hydrated || busy}
					onChange={(event) => {
						setName(event.target.value);
						if (error) setError("");
						if (state.kind === "saved") setState({ kind: "idle" });
					}}
				/>
				<div className="control-actions">
					<Button
						type="submit"
						busy={busy}
						busyLabel="Saving…"
						disabled={!hydrated}
					>
						Save draft
					</Button>
					<Button
						variant="secondary"
						disabled={!hydrated || busy}
						onClick={reset}
					>
						Reset example
					</Button>
				</div>
				<p className="control-demo-status" role="status">
					{message}
				</p>
			</form>
			<div className="control-navigation">
				<p>
					<Link className="control-link" to="/tokens/surfaces">
						Read about surfaces
					</Link>
				</p>
				<Link
					className="control-button"
					data-variant="secondary"
					to="/tokens/typography"
				>
					Open typography guide
				</Link>
			</div>
			<div className="control-extra-fields">
				<TextInput
					id={`reference-${theme}`}
					label="Reference (read-only)"
					hint="Focusable and copyable, but not editable."
					value="DRAFT-001"
					readOnly
				/>
				<TextInput
					id={`unavailable-${theme}`}
					label="Unavailable field (disabled)"
					hint="Not editable, focusable, or submitted."
					value="Not available yet"
					disabled
				/>
				<Button disabled>Unavailable action</Button>
			</div>
		</article>
	);
}
