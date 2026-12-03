import { useState } from "react";
import {
	type Corner,
	cornerOptions,
	type Edge,
	type Elevation,
	edgeOptions,
	elevationOptions,
	geometryPresets,
} from "../../content/geometry";
import { Button } from "../controls/Button";
import { Select } from "../controls/Select";
import { useWorkbench } from "../Workbench";

export function GeometryCard({
	edge,
	corner,
	elevation,
	filled = true,
}: {
	edge: Edge;
	corner: Corner;
	elevation: Elevation;
	filled?: boolean;
}) {
	let surface = "0";
	if (filled) surface = "1";
	return (
		<article
			className="geometry-card"
			data-edge={edge}
			data-corner={corner}
			data-elevation={elevation}
			data-surface={surface}
		>
			<header>
				<h3>Project notes</h3>
				<span className="geometry-badge">Draft</span>
			</header>
			<p>Keep the important decisions in one place.</p>
			<footer>Updated today · 3 notes</footer>
		</article>
	);
}

export function GeometryStage({
	theme,
	children,
}: {
	theme: "light" | "dark";
	children: React.ReactNode;
}) {
	return (
		<div className="geometry-stage" data-theme={theme} data-surface="0">
			{children}
		</div>
	);
}

export function GeometryComparison() {
	return (
		<section className="section" aria-labelledby="geometry-comparison-heading">
			<h2 id="geometry-comparison-heading">How much structure do we need?</h2>
			<p className="muted reading">
				The content, spacing, and corner shape stay the same. Only the
				separation treatment changes. Light and dark examples establish their
				own theme, regardless of the workbench above.
			</p>
			<section
				className="geometry-table-scroll"
				aria-label="Scrollable structure comparison"
				// biome-ignore lint/a11y/noNoninteractiveTabindex: The wide comparison needs keyboard scrolling.
				tabIndex={0}
			>
				<table className="geometry-comparison">
					<caption className="sr-only">Border and elevation comparison</caption>
					<thead>
						<tr>
							<th scope="col">Treatment</th>
							<th scope="col">Light mode</th>
							<th scope="col">Dark mode</th>
						</tr>
					</thead>
					<tbody>
						{geometryPresets.map((preset) => (
							<tr key={preset.id}>
								<th scope="row">
									<span>{preset.title}</span>
									<p className="geometry-treatment-description">
										{preset.description}
									</p>
								</th>
								<td>
									<GeometryStage theme="light">
										<GeometryCard {...preset} />
									</GeometryStage>
								</td>
								<td>
									<GeometryStage theme="dark">
										<GeometryCard {...preset} />
									</GeometryStage>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</section>
			<aside className="note">
				<strong>Use the least treatment that makes the structure clear.</strong>{" "}
				Whitespace groups. Borders mark boundaries. Shadows suggest separation
				from the plane. A different fill establishes another surface. None of
				these alone makes something interactive.
			</aside>
		</section>
	);
}

export function GeometryPlayground() {
	const { hydrated } = useWorkbench();
	const [edge, setEdge] = useState<Edge>("subtle");
	const [corner, setCorner] = useState<Corner>("rounded");
	const [elevation, setElevation] = useState<Elevation>("flat");
	return (
		<section className="section" aria-labelledby="geometry-playground-heading">
			<h2 id="geometry-playground-heading">Change one decision at a time.</h2>
			<p className="muted reading">
				Keep the panel fill and content fixed. Change its border, corner shape,
				or visual elevation. These settings affect only the specimens—not the
				rest of the site.
			</p>
			<div className="geometry-controls">
				<label htmlFor="geometry-edge">
					Panel border
					<Select
						id="geometry-edge"
						value={edge}
						disabled={!hydrated}
						onChange={(event) => {
							const option = edgeOptions.find(
								(item) => item.value === event.target.value,
							);
							if (option) setEdge(option.value);
						}}
					>
						{edgeOptions.map((item) => (
							<option value={item.value} key={item.value}>
								{item.label}
							</option>
						))}
					</Select>
				</label>
				<label htmlFor="geometry-corner">
					Corner radius
					<Select
						id="geometry-corner"
						value={corner}
						disabled={!hydrated}
						onChange={(event) => {
							const option = cornerOptions.find(
								(item) => item.value === event.target.value,
							);
							if (option) setCorner(option.value);
						}}
					>
						{cornerOptions.map((item) => (
							<option value={item.value} key={item.value}>
								{item.label}
							</option>
						))}
					</Select>
				</label>
				<label htmlFor="geometry-elevation">
					Visual elevation
					<Select
						id="geometry-elevation"
						value={elevation}
						disabled={!hydrated}
						onChange={(event) => {
							const option = elevationOptions.find(
								(item) => item.value === event.target.value,
							);
							if (option) setElevation(option.value);
						}}
					>
						{elevationOptions.map((item) => (
							<option value={item.value} key={item.value}>
								{item.label}
							</option>
						))}
					</Select>
				</label>
				<Button
					variant="secondary"
					disabled={!hydrated}
					onClick={() => {
						setEdge("subtle");
						setCorner("rounded");
						setElevation("flat");
					}}
				>
					Reset treatments
				</Button>
			</div>
			<div className="geometry-playground-pair">
				{(["light", "dark"] satisfies ("light" | "dark")[]).map((theme) => (
					<GeometryStage key={theme} theme={theme}>
						<p className="geometry-theme-label">{theme} mode</p>
						<GeometryCard edge={edge} corner={corner} elevation={elevation} />
					</GeometryStage>
				))}
			</div>
			<p className="note">
				<strong>Elevation isn't z-index.</strong> A shadow is a visual cue; it
				doesn't put an element above its siblings. Actual overlays also need
				deliberate stacking, positioning, keyboard behavior, and focus
				management. This example is just a static panel.
			</p>
		</section>
	);
}
