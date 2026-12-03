import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { defaultTableSearch } from "../../tables/projects";
import { Button } from "../controls/Button";
import { Select } from "../controls/Select";
import type { AnnounceFeedback } from "../feedback/FeedbackAnnouncements";
import { useWorkbench } from "../Workbench";

type ViewState = "empty" | "filtered" | "unavailable" | "loading" | "ready";

export function EmptyFeedbackDemo({
	announce,
}: {
	announce: AnnounceFeedback;
}) {
	const { hydrated } = useWorkbench();
	const focusResult = useRef(false);
	const [state, setState] = useState<ViewState>("empty");
	const [completedRetry, setCompletedRetry] = useState(0);
	useEffect(() => {
		if (state === "ready" && focusResult.current) {
			if (document.activeElement === document.body)
				document.getElementById("feedback-example-view")?.focus();
			focusResult.current = false;
		}
	}, [state]);
	useEffect(() => {
		if (state !== "loading") return;
		const timer = setTimeout(() => {
			setState("ready");
			setCompletedRetry((current) => current + 1);
		}, 800);
		return () => clearTimeout(timer);
	}, [state]);
	useEffect(() => {
		if (completedRetry > 0)
			announce("Saved views loaded. One example view is available.", "polite");
	}, [completedRetry, announce]);
	// The callback is supplied by the page and stays stable across renders.
	function choose(value: string) {
		if (
			value === "empty" ||
			value === "filtered" ||
			value === "unavailable" ||
			value === "ready"
		) {
			setState(value);
			let message = "No saved views yet.";
			if (value === "filtered")
				message = "No matching saved views. The example filter is archived.";
			if (value === "unavailable") {
				announce(
					"Saved views couldn't be loaded. Retry is available.",
					"assertive",
				);
				return;
			}
			if (value === "ready") message = "One example saved view is available.";
			announce(message, "polite");
		}
	}
	return (
		<section className="section" aria-labelledby="feedback-empty-heading">
			<h2 id="feedback-empty-heading">Say what's missing—and why.</h2>
			<p className="muted reading">
				These simulated collection results need different next steps. “Nothing
				exists” is not the same as “nothing matches” or “we couldn't find out.”
			</p>
			<label
				className="feedback-status-control"
				htmlFor="feedback-collection-state"
			>
				Collection example
				<Select
					id="feedback-collection-state"
					value={state}
					disabled={!hydrated || state === "loading"}
					onChange={(event) => choose(event.target.value)}
				>
					<option value="empty">Empty collection</option>
					<option value="filtered">No matching results</option>
					<option value="unavailable">Load failure</option>
					<option value="loading" disabled>
						Loading…
					</option>
					<option value="ready">Example available</option>
				</Select>
			</label>
			<section
				className="feedback-demo"
				data-surface="1"
				aria-label="Saved views example"
			>
				{state === "empty" && (
					<>
						<h3>No saved views yet.</h3>
						<p className="feedback-secondary">
							Save a view so you can return to a useful subset of projects.
						</p>
						<div>
							<Button
								disabled={!hydrated}
								onClick={() => {
									focusResult.current = true;
									setState("ready");
									announce("Created an example saved view.", "polite");
								}}
							>
								Create an example view
							</Button>
						</div>
					</>
				)}
				{state === "filtered" && (
					<>
						<h3>No matching saved views.</h3>
						<p className="feedback-secondary">
							Example filter: “archived”. An example view exists, but it doesn't
							match.
						</p>
						<div>
							<Button
								variant="secondary"
								onClick={() => {
									focusResult.current = true;
									setState("ready");
									announce(
										"Example filter cleared. One saved view is available.",
										"polite",
									);
								}}
							>
								Clear example filter
							</Button>
						</div>
					</>
				)}
				{state === "unavailable" && (
					<>
						<h3>Saved views couldn't be loaded.</h3>
						<p className="feedback-secondary">
							We don't know whether this collection is empty. Keep the
							explanation here and offer a retry.
						</p>
						<div>
							<Button
								variant="secondary"
								onClick={() => {
									focusResult.current = true;
									setState("loading");
									announce("Loading saved views…", "polite");
								}}
							>
								Retry saved views
							</Button>
						</div>
					</>
				)}
				{state === "loading" && (
					<>
						<h3>Loading saved views…</h3>
						<p className="feedback-secondary">
							This is an 800ms local simulation, not an empty result.
						</p>
					</>
				)}
				{state === "ready" && (
					<>
						<h3>Saved views</h3>
						<ul className="feedback-saved-views">
							<li>
								<Link
									className="control-link"
									id="feedback-example-view"
									to="/patterns/tables"
									search={{ ...defaultTableSearch, status: "Active" }}
								>
									Active projects
								</Link>
								<p className="feedback-secondary">
									A real destination: the Projects table filtered to active
									records.
								</p>
							</li>
						</ul>
					</>
				)}
			</section>
		</section>
	);
}
