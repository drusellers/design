type PreviewState = "default" | "hover" | "pressed" | "focus" | "disabled";
const states: { state: PreviewState; label: string }[] = [
	{ state: "default", label: "Default" },
	{ state: "hover", label: "Hover" },
	{ state: "pressed", label: "Pressed" },
	{ state: "focus", label: "Keyboard focus" },
	{ state: "disabled", label: "Unavailable" },
];

export function ControlMatrix() {
	return (
		<section className="section" aria-labelledby="control-matrix-heading">
			<h2 id="control-matrix-heading">The states, side by side.</h2>
			<p className="muted reading">
				These are frozen visual specimens, not working controls. Hover and
				pressed describe pointer states; focus shows where the keyboard is. Try
				the real controls below.
			</p>
			<section
				className="control-matrix-scroll"
				aria-label="Scrollable control state comparison"
				// biome-ignore lint/a11y/noNoninteractiveTabindex: A wide comparison needs keyboard scrolling.
				tabIndex={0}
			>
				<table className="control-matrix">
					<caption className="sr-only">Control state comparison</caption>
					<thead>
						<tr>
							<th scope="col">State</th>
							<th scope="col">Button</th>
							<th scope="col">Text link</th>
							<th scope="col">Link button</th>
							<th scope="col">Text input</th>
						</tr>
					</thead>
					<tbody>
						{states.map(({ state, label }) => (
							<tr key={state}>
								<th scope="row">{label}</th>
								<td>
									<span className="sr-only">Action button: {label}</span>
									<div inert aria-hidden="true">
										<button
											type="button"
											className="control-button"
											data-variant="primary"
											data-preview-state={state}
											disabled={state === "disabled"}
										>
											Save draft
										</button>
									</div>
								</td>
								<td>
									<span className="sr-only">Navigation link: {label}</span>
									<div inert aria-hidden="true">
										{state === "disabled" && (
											<span className="control-link-unavailable">
												View notes
											</span>
										)}
										{state !== "disabled" && (
											<a
												className="control-link"
												href="/tokens/surfaces"
												data-preview-state={state}
											>
												View notes
											</a>
										)}
									</div>
								</td>
								<td>
									<span className="sr-only">
										Button-styled navigation link: {label}
									</span>
									<div inert aria-hidden="true">
										{state === "disabled" && (
											<span className="control-button control-unavailable">
												Open guide
											</span>
										)}
										{state !== "disabled" && (
											<a
												className="control-button"
												data-variant="secondary"
												href="/tokens/typography"
												data-preview-state={state}
											>
												Open guide
											</a>
										)}
									</div>
								</td>
								<td>
									<span className="sr-only">Text input: {label}</span>
									{state === "pressed" && (
										<span className="control-hint">
											No separate pressed state
										</span>
									)}
									{state !== "pressed" && (
										<div inert aria-hidden="true">
											<input
												type="text"
												className="control-input"
												aria-label={`${label} text input specimen`}
												defaultValue="Project notes"
												disabled={state === "disabled"}
												data-preview-state={state}
											/>
										</div>
									)}
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</section>
			<p className="note">
				A pressed link is a moment during activation, not a selected toggle. A
				link styled as a button is still an anchor. There is no native disabled
				link: the unavailable examples are plain text without an{" "}
				<code>href</code>.
			</p>
		</section>
	);
}
