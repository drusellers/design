import { useState } from "react";
import { useWorkbench } from "./Workbench";

export function CopyButton({
	value,
	label,
	text = "Copy",
}: {
	value: string;
	label: string;
	text?: string;
}) {
	const { hydrated } = useWorkbench();
	const [status, setStatus] = useState("");
	async function copy() {
		try {
			await navigator.clipboard.writeText(value);
			setStatus("Copied");
		} catch {
			setStatus("Copy unavailable");
		}
	}
	return (
		<span className="copy-control">
			<button
				type="button"
				className="small-button"
				aria-label={label}
				disabled={!hydrated}
				onClick={copy}
			>
				{status || text}
			</button>
			<span className="sr-only" role="status">
				{status}
			</span>
		</span>
	);
}
