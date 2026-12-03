import tokens from "virtual:token-catalog";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeading } from "../components/PageHeading";
import { ControlMatrix } from "../components/specimens/ControlMatrix";
import { ControlPlayground } from "../components/specimens/ControlPlayground";

export const Route = createFileRoute("/controls")({
	head: () => ({ meta: [{ title: "Controls — Design" }] }),
	component: Controls,
});
const contract = tokens.filter(
	(token) =>
		token.selector === ":root" &&
		["Actions / Role", "Controls / Field"].includes(token.group),
);

function Controls() {
	return (
		<>
			<PageHeading
				number="01"
				category="Components"
				title="Make the next step obvious."
			>
				Buttons perform actions. Links navigate. A link can look like a button
				without becoming one. Text inputs collect editable information.
			</PageHeading>
			<ControlMatrix />
			<section className="section" aria-labelledby="control-live-heading">
				<h2 id="control-live-heading">Try the real thing.</h2>
				<p className="muted reading">
					Tab through the controls. Activate buttons with Enter or Space; follow
					links with Enter. Clear the name and save to see an associated error.
					A valid save simulates an 800ms delay—no network request or persistent
					storage.
				</p>
				<div className="control-playgrounds">
					<ControlPlayground theme="light" />
					<ControlPlayground theme="dark" />
				</div>
				<aside className="note">
					<strong>
						Loading, disabled, and read-only are not interchangeable.
					</strong>{" "}
					Loading prevents duplicate actions and announces progress. Disabled
					controls leave the tab order and form submission. Read-only inputs
					remain focusable, copyable, and included in submission. Errors are
					explained in text, not just color.
				</aside>
			</section>
			<section className="section" aria-labelledby="control-semantics-heading">
				<h2 id="control-semantics-heading">
					Appearance doesn't decide behavior.
				</h2>
				<div className="control-semantics">
					<article className="panel">
						<h3>Button</h3>
						<code>&lt;button type="button"&gt;</code>
						<p>
							Perform an action in the current context. Use{" "}
							<code>type="submit"</code> when it submits a form; don't rely on
							the browser's default.
						</p>
					</article>
					<article className="panel">
						<h3>Text link</h3>
						<code>&lt;a href="…"&gt;</code>
						<p>
							Go somewhere. Keep the underline so navigation doesn't rely on
							color. Native link behaviors—opening a new tab, copying a
							URL—should keep working.
						</p>
					</article>
					<article className="panel">
						<h3>Link button</h3>
						<code>&lt;a class="control-button" href="…"&gt;</code>
						<p>
							A prominent destination, not a different semantic role. Don't add{" "}
							<code>role="button"</code> or a fake disabled attribute.
						</p>
					</article>
					<article className="panel">
						<h3>Text input</h3>
						<code>&lt;label&gt; + &lt;input type="text"&gt;</code>
						<p>
							A persistent label names the field. Hint and error text are
							connected with <code>aria-describedby</code>; a placeholder is not
							the label.
						</p>
					</article>
				</div>
			</section>
			<section className="section">
				<h2>State is part of the token contract.</h2>
				<p className="muted reading">
					The same semantic tokens drive real pseudo-classes and frozen
					specimens. Colors remain provisional. Theme swaps the mappings;
					density changes padding and minimum height without changing the
					components.
				</p>
				<details className="control-token-contract">
					<summary>
						Inspect the control token vocabulary ({contract.length} defaults)
					</summary>
					<ul>
						{contract.map((token) => (
							<li key={token.id}>
								<code>{token.name}</code>
								<code className="muted">{token.value}</code>
							</li>
						))}
					</ul>
				</details>
				<Link to="/selection">
					Explore checkboxes, radio groups, switches, and selects →
				</Link>
				<Link to="/tokens">Browse authored values and theme overrides →</Link>
			</section>
		</>
	);
}
