import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/navigation/settings")({
	head: () => ({ meta: [{ title: "Settings — Navigation — Design" }] }),
	component: Settings,
});
function Settings() {
	return (
		<section
			className="section reading"
			aria-labelledby="navigation-settings-heading"
		>
			<h2 id="navigation-settings-heading">Settings</h2>
			<p>
				This destination demonstrates the third sibling in the section. The
				current marker is not a completion checkmark, and arriving here doesn't
				save or approve anything.
			</p>
			<p>
				Actual editing and recovery belong to the task. Our complete settings
				form has its own saved baseline, validation, cancel behavior, and
				simulated save failures. Ordinary navigation doesn't promise protection
				against losing edits.
			</p>
			<div className="navigation-actions">
				<Link className="control-link" to="/patterns/forms">
					Open the complete settings form →
				</Link>
				<Link className="control-link" to="/tokens/navigation">
					Review safe progression →
				</Link>
			</div>
			<nav
				className="navigation-adjacent"
				aria-label="Adjacent navigation sections"
			>
				<Link className="control-link" to="/navigation/activity">
					← Activity
				</Link>
				<Link className="control-link" to="/navigation">
					Return to navigation overview →
				</Link>
			</nav>
		</section>
	);
}
