import tokens from "virtual:token-catalog";
import { useEffect, useRef, useState } from "react";
import { containerGeometry } from "../../containers/geometry";
import { estimateCssArea, screenPresets } from "../../screens/screenSizes";
import { Select } from "../controls/Select";
import { useWorkbench } from "../Workbench";

const roles = [
	{
		name: "--content-reading",
		label: "Reading",
		use: "Paragraphs, instructions, and the text inside a wider composition. A ceiling, not a fixed line length.",
	},
	{
		name: "--content-page",
		label: "Page",
		use: "The ordinary page composition: headings, related sections, and supporting context. Includes its inline gutters.",
	},
	{
		name: "--content-screen",
		label: "Screen",
		use: "A board, map, or multi-pane tool that benefits from the available width. No local maximum; prose still gets a reading constraint.",
	},
];
const windows = [
	{ value: 1, label: "Full width" },
	{ value: 0.5, label: "Half width" },
	{ value: 1 / 3, label: "Third width" },
];
const fullAreas = screenPresets.map((preset) => ({
	preset,
	area: estimateCssArea({ ...preset, pageZoom: 1, windowFraction: 1 }),
}));
const ruler = Math.max(...fullAreas.map(({ area }) => area.width));
interface Measurements {
	reading: number;
	page: number;
	gutter: number;
	rem: number;
}

export function ContainerComparisons() {
	const { hydrated } = useWorkbench();
	const probes = useRef<HTMLDivElement>(null);
	const [measurements, setMeasurements] = useState<Measurements | null>(null);
	const [fraction, setFraction] = useState(1);
	useEffect(() => {
		const root = probes.current;
		if (!root) return;
		const reading = root.querySelector('[data-probe="reading"]');
		const page = root.querySelector('[data-probe="page"]');
		const gutter = root.querySelector('[data-probe="gutter"]');
		const rem = root.querySelector('[data-probe="rem"]');
		if (!reading || !page || !gutter || !rem) return;
		function measure() {
			if (!reading || !page || !gutter || !rem) return;
			setMeasurements({
				reading: reading.getBoundingClientRect().width,
				page: page.getBoundingClientRect().width,
				gutter: gutter.getBoundingClientRect().width,
				rem: rem.getBoundingClientRect().width,
			});
		}
		measure();
		const observer = new ResizeObserver(measure);
		for (const element of [reading, page, gutter, rem])
			observer.observe(element);
		return () => observer.disconnect();
	}, []);
	return (
		<>
			<div className="container-probes" aria-hidden="true" ref={probes}>
				<span data-probe="reading" />
				<span data-probe="page" />
				<span data-probe="gutter" />
				<span data-probe="rem" />
			</div>
			<section className="section" aria-labelledby="container-roles-heading">
				<h2 id="container-roles-heading">
					Three jobs. Not three device sizes.
				</h2>
				<section
					className="container-table-scroll"
					aria-label="Scrollable container role guide"
					// biome-ignore lint/a11y/noNoninteractiveTabindex: The comparison table must remain keyboard-scrollable.
					tabIndex={0}
				>
					<table className="container-role-table">
						<caption className="sr-only">
							Reading, Page, and Screen container roles
						</caption>
						<thead>
							<tr>
								<th scope="col">Role</th>
								<th scope="col">CSS source</th>
								<th scope="col">Use it for</th>
							</tr>
						</thead>
						<tbody>
							{roles.map((role) => {
								const token = tokens.find(
									(entry) =>
										entry.selector === ":root" && entry.name === role.name,
								);
								return (
									<tr key={role.name}>
										<th scope="row">{role.label}</th>
										<td>
											<code>{role.name}</code>
											<code className="muted">{token?.value}</code>
										</td>
										<td>{role.use}</td>
									</tr>
								);
							})}
						</tbody>
					</table>
				</section>
				<p className="note reading">
					A container is a width constraint, not a card. It doesn't need a
					background, border, rounded corners, or shadow.
				</p>
			</section>
			<section className="section" aria-labelledby="container-diagrams-heading">
				<h2 id="container-diagrams-heading">
					Same containers. Different amounts of room.
				</h2>
				<p className="muted reading">
					Each window uses the same ruler: {ruler} CSS pixels spans the drawing
					area. Window rectangles keep their proportions; shaded bands show Page
					and Reading, centered inside Screen. The bands are guides, not a
					prescription to box the interface. Screen, Page, and Reading use
					progressively deeper blue-gray tones, with labels and boundaries
					reinforcing the distinction in every theme.
				</p>
				<label className="container-window-control" htmlFor="container-window">
					Desktop window
					<Select
						id="container-window"
						value={fraction}
						disabled={!hydrated}
						onChange={(event) => {
							const option = windows.find(
								(item) => String(item.value) === event.target.value,
							);
							if (option) setFraction(option.value);
						}}
					>
						{windows.map((option) => (
							<option value={option.value} key={option.value}>
								{option.label}
							</option>
						))}
					</Select>
				</label>
				{!measurements && (
					<p className="muted">Measuring CSS container roles…</p>
				)}
				{measurements && (
					<>
						<ul
							className="container-legend"
							aria-label="Container diagram legend"
						>
							<li>
								<span
									className="container-swatch container-swatch-screen"
									aria-hidden="true"
								/>
								Screen · available window
							</li>
							<li>
								<span
									className="container-swatch container-swatch-page"
									aria-hidden="true"
								/>
								Page · up to{" "}
								{Number((measurements.page / measurements.rem).toFixed(2))}rem /{" "}
								<span data-page-maximum>{Math.round(measurements.page)}</span>{" "}
								CSS px
							</li>
							<li>
								<span
									className="container-swatch container-swatch-reading"
									aria-hidden="true"
								/>
								Reading · up to{" "}
								{Number((measurements.reading / measurements.rem).toFixed(2))}
								rem /{" "}
								<span data-reading-maximum>
									{Math.round(measurements.reading)}
								</span>{" "}
								CSS px
							</li>
						</ul>
						<p className="container-fine-print">
							Measured from current CSS: 1rem = {measurements.rem} CSS px; page
							gutter = {measurements.gutter} CSS px per side. Change density or
							text size and the guides follow. These are illustrative window
							estimates, not monitor detection.
						</p>
						<div className="container-window-figures">
							{fullAreas.map(({ preset, area: full }) => {
								let windowFraction = fraction;
								if (preset.mobile) windowFraction = 1;
								const area = estimateCssArea({
									...preset,
									pageZoom: 1,
									windowFraction,
								});
								const geometry = containerGeometry({
									windowWidth: area.width,
									pageMaximum: measurements.page,
									readingMaximum: measurements.reading,
									gutter: measurements.gutter,
								});
								let scale = `${preset.effectiveScale * 100}% effective scale`;
								if (preset.mobile)
									scale = "3× nominal mapping; unaffected by desktop split";
								const description = `${preset.label}: estimated window ${area.width} by ${area.height} CSS pixels. Page outer width ${Math.round(geometry.pageWidth)}, reading width ${Math.round(geometry.readingWidth)} CSS pixels. Both centered. Full reference window ${full.width} CSS pixels wide.`;
								return (
									<figure className="container-window-figure" key={preset.id}>
										<figcaption>
											<strong>{preset.label}</strong>
											<span className="muted">
												{preset.panelWidth} × {preset.panelHeight} physical px ·{" "}
												{scale}
											</span>
											<span className="container-window-numbers">
												{area.width} × {area.height} CSS px
											</span>
										</figcaption>
										<svg
											className="container-window-diagram"
											viewBox={`-8 -8 ${ruler + 16} ${area.height + 16}`}
											role="img"
											aria-label={description}
											data-window={preset.id}
										>
											<title>{description}</title>
											<rect
												className="container-band-screen"
												width={area.width}
												height={area.height}
											/>
											<rect
												className="container-band-page"
												x={geometry.pageOffset}
												width={geometry.pageWidth}
												height={area.height}
											/>
											<rect
												className="container-band-reading"
												x={geometry.readingOffset}
												width={geometry.readingWidth}
												height={area.height}
											/>
											<rect
												className="container-window-outline"
												width={area.width}
												height={area.height}
											/>
											{[
												{
													role: "screen",
													label: "Screen",
													x: 24,
													y: 24,
													width: 260,
												},
												{
													role: "page",
													label: "Page",
													x: geometry.pageOffset + 24,
													y: 152,
													width: 200,
												},
												{
													role: "reading",
													label: "Reading",
													x: geometry.readingOffset + 24,
													y: 280,
													width: 280,
												},
											].map((label) => (
												<g
													className="container-diagram-label"
													data-role={label.role}
													key={label.role}
												>
													<rect
														x={label.x}
														y={label.y}
														width={label.width}
														height={100}
													/>
													<text x={label.x + 20} y={label.y + 70}>
														{label.label}
													</text>
												</g>
											))}
										</svg>
										<p className="container-fine-print">
											Screen {area.width} · Page{" "}
											{Math.round(geometry.pageWidth)} · Reading{" "}
											{Math.round(geometry.readingWidth)} · outside page:{" "}
											{Math.round(geometry.pageOffset)} CSS px each side.
										</p>
									</figure>
								);
							})}
						</div>
					</>
				)}
				<p className="muted reading">
					Splitting a desktop window changes its width, not its height. The
					phone stays at its nominal full area. All estimates exclude browser
					chrome and safe areas. 4K at 150% and 5K at 200% deliberately produce
					the same window here.
				</p>
			</section>
		</>
	);
}
