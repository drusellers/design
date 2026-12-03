import tokens from "virtual:token-catalog";

function DensityPanel({ density }: { density: string }) {
	return (
		<article className="density-example" data-density={density}>
			<p className="eyebrow">{density}</p>
			<h3>Project notes</h3>
			<p className="muted">
				The same markup. The same component. Different spacing relationships.
			</p>
			<div className="example-field">
				<label htmlFor={`name-${density}`}>Project name</label>
				<input id={`name-${density}`} defaultValue="A working vocabulary" />
			</div>
			<div className="example-actions">
				<button type="button" disabled>
					Save draft
				</button>
				<span className="muted">Spacing specimen</span>
			</div>
		</article>
	);
}

export function SpaceSpecimen() {
	const scale = tokens.filter((token) => token.group === "Spacing / Scale");
	const roles = tokens.filter(
		(token) => token.group === "Spacing / Role" && token.selector === ":root",
	);
	return (
		<>
			<section className="section">
				<h2>A small, shared scale.</h2>
				<p className="muted reading">
					Rem-based spacing respects browser text preferences. Fractional token
					names use a hyphen: <code>--space-1-5</code> is the 1.5 step.
				</p>
				<div className="space-scale">
					{scale.map((token) => (
						<div className="space-row" key={token.id}>
							<code>{token.name}</code>
							<span className="muted">{token.value}</span>
							<span
								className="space-bar"
								aria-hidden="true"
								style={{ inlineSize: `var(${token.name})` }}
							/>
						</div>
					))}
				</div>
			</section>
			<section className="section">
				<h2>Values become responsibilities.</h2>
				<p className="muted reading">
					Components consume roles such as panel padding and control spacing.
					Density changes those mappings; it doesn't replace the scale.
				</p>
				<div className="spacing-roles">
					{roles.map((token) => (
						<div className="spacing-role" key={token.id}>
							<code>{token.name}</code>
							<code className="muted">{token.value}</code>
						</div>
					))}
				</div>
			</section>
			<section className="section">
				<h2>Comfortable / compact</h2>
				<p className="muted reading">
					These two containers establish their own density, independent of the
					workbench control above.
				</p>
				<div className="density-grid">
					<DensityPanel density="comfortable" />
					<DensityPanel density="compact" />
				</div>
			</section>
		</>
	);
}
