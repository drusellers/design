import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeading } from "../components/PageHeading";
import { SettingsForm } from "../components/specimens/SettingsForm";
import stylesheet from "../styles/forms.css?url";

export const Route = createFileRoute("/patterns/forms")({
	head: () => ({
		meta: [{ title: "Forms — Design" }],
		links: [{ rel: "stylesheet", href: stylesheet }],
	}),
	component: Forms,
});
const states = [
	{
		name: "Unchanged",
		meaning: "A clear starting point.",
		behavior:
			"Save and cancel are unavailable until there's something to commit or discard.",
	},
	{
		name: "Unsaved",
		meaning: "An edit is not yet a saved decision.",
		behavior:
			"Keep the primary save action visible. Don't imply that typing has already saved anything.",
	},
	{
		name: "Invalid",
		meaning: "Some fields need attention.",
		behavior:
			"On submit, focus an error summary with links to the fields. Keep associated hints and specific inline errors.",
	},
	{
		name: "Saving",
		meaning: "The commitment is in progress.",
		behavior:
			"Announce progress, prevent duplicate submissions, and hold the submitted values steady.",
	},
	{
		name: "Saved",
		meaning: "The new baseline is established.",
		behavior:
			"Acknowledge success without clearing the form. Future cancel returns here.",
	},
	{
		name: "Failed",
		meaning: "The save didn't happen.",
		behavior:
			"Say so explicitly. Preserve the edits, keep the old saved baseline, and make retry possible.",
	},
];

function Forms() {
	return (
		<>
			<PageHeading
				number="01"
				category="Patterns"
				title="A form is a conversation."
			>
				Explain what you need, make it easy to answer, and help people recover
				when something goes wrong. Here's the system working as a real
				composition—not another collection of inputs.
			</PageHeading>
			<aside className="note">
				<strong>Try the whole flow.</strong> Change a value, clear a required
				field, or choose a failed save. Switch the workbench theme and density
				while editing; the form keeps its state. This example does not guard
				navigation or save to a server.
			</aside>
			<section className="section" aria-label="Settings form exploration">
				<SettingsForm />
			</section>
			<section className="section" aria-labelledby="forms-anatomy-heading">
				<h2 id="forms-anatomy-heading">The anatomy of a useful field.</h2>
				<div className="forms-principles">
					<article className="panel">
						<h3>Label: what is this?</h3>
						<p>
							A persistent name outside the input. Write it in the person's
							vocabulary. Mark optional fields rather than scattering
							unexplained asterisks.
						</p>
					</article>
					<article className="panel">
						<h3>Hint: what helps?</h3>
						<p>
							Explain a format, limit, or consequence before someone makes an
							error. Don't put essential instructions in a disappearing
							placeholder.
						</p>
					</article>
					<article className="panel">
						<h3>Error: how do I fix it?</h3>
						<p>
							Be specific and actionable. “Enter a valid email address” helps
							more than “Invalid input.” Errors use text and a stronger
							boundary—not color alone.
						</p>
					</article>
				</div>
			</section>
			<section
				className="section reading"
				aria-labelledby="forms-autocomplete-heading"
			>
				<h2 id="forms-autocomplete-heading">Whose information is this?</h2>
				<p>
					Choose autocomplete behavior by whose details are being entered—not
					just whether the app is internal or public.
				</p>
				<ul>
					<li>
						<strong>Staff entering customer or contact records:</strong> use{" "}
						<code>{'<form autoComplete="off">'}</code> so the operator's saved
						identity is not offered for someone else's record. Apply it to
						standalone inputs too, and avoid field-level autocomplete tokens
						that override the form's setting.
					</li>
					<li>
						<strong>People entering their own details:</strong> use accurate
						tokens such as <code>name</code>, <code>email</code>, and{" "}
						<code>tel</code>. This includes a staff member's own profile in an
						internal app. Use distinct <code>section-*</code> prefixes for
						repeated contact groups.
					</li>
					<li>
						<strong>Sign-in is different:</strong> keep appropriate{" "}
						<code>username</code>, <code>current-password</code>,{" "}
						<code>new-password</code>, and <code>one-time-code</code> tokens,
						including on internal sign-in screens.
					</li>
				</ul>
				<aside className="note">
					<strong>A request, not a guarantee.</strong> Browsers and password
					managers such as 1Password and LastPass may ignore{" "}
					<code>autoComplete="off"</code>. Test representative forms with saved
					identities and the supported extensions enabled. This is not a
					security control; don't use fake field names or password tokens to
					trick autofill. Shared inputs must forward <code>autoComplete</code>
					to the native control.
				</aside>
			</section>
			<section className="section" aria-labelledby="forms-states-heading">
				<h2 id="forms-states-heading">The form has a lifecycle.</h2>
				<p className="muted reading">
					Validation runs when you submit. Editing clears that field's previous
					error; it doesn't interrupt every keystroke with new errors. A real
					application would also validate at the server boundary.
				</p>
				<div className="forms-state-list">
					{states.map((state) => (
						<article key={state.name}>
							<div>
								<h3>{state.name}</h3>
								<p>{state.meaning}</p>
							</div>
							<p>{state.behavior}</p>
						</article>
					))}
				</div>
			</section>
			<section className="section reading">
				<h2>Composition, not a new visual language.</h2>
				<p>
					This pattern uses our existing controls, surfaces, spacing roles,
					focus ring, and radius. Density changes rhythm; it doesn't change
					labels, reading order, or validation behavior.
				</p>
				<p className="muted">
					There is no autosave, network request, persistence, or navigation
					guard in this specimen. The simulated save result is a teaching
					control—not a field in the settings.
				</p>
				<Link to="/controls">Review the individual controls →</Link>
			</section>
		</>
	);
}
