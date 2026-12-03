import { useState } from "react";
import {
	estimateCssArea,
	formatArea,
	screenPresets,
} from "../../screens/screenSizes";
import { Select } from "../controls/Select";
import { useWorkbench } from "../Workbench";

const scales = [
	{ value: 1, label: "100%" },
	{ value: 1.25, label: "125%" },
	{ value: 1.5, label: "150%" },
	{ value: 1.75, label: "175%" },
	{ value: 2, label: "200%" },
	{ value: 2.5, label: "250%" },
	{ value: 3, label: "300% / 3×" },
];
const zooms = [
	{ value: 1, label: "100%" },
	{ value: 1.25, label: "125%" },
	{ value: 1.5, label: "150%" },
	{ value: 2, label: "200%" },
];
const windows = [
	{ value: 1, label: "Full width" },
	{ value: 0.5, label: "Half width" },
];

export function ScreenCalculator() {
	const { hydrated } = useWorkbench();
	const [preset, setPreset] = useState(screenPresets[1]);
	const [scale, setScale] = useState(preset.effectiveScale);
	const [zoom, setZoom] = useState(1);
	const [fraction, setFraction] = useState(1);
	const area = estimateCssArea({
		...preset,
		effectiveScale: scale,
		pageZoom: zoom,
		windowFraction: fraction,
	});
	const desktopDisabled = !hydrated || preset.mobile;
	return (
		<section className="section" aria-labelledby="screen-calculator-heading">
			<h2 id="screen-calculator-heading">
				More panel pixels doesn't always mean more room.
			</h2>
			<p className="muted reading">
				A simplified full-panel model: physical pixels ÷ effective scale ÷
				desktop page zoom. The half-width option halves only width. We round to
				the nearest CSS pixel and ignore browser chrome, window borders, and
				platform-specific rendering.
			</p>
			<div className="screens-calculator">
				<div className="screens-calculator-controls">
					<label htmlFor="screen-preset">
						Screen example
						<Select
							id="screen-preset"
							value={preset.id}
							disabled={!hydrated}
							onChange={(event) => {
								const next = screenPresets.find(
									(item) => item.id === event.target.value,
								);
								if (next) {
									setPreset(next);
									setScale(next.effectiveScale);
									setZoom(1);
									setFraction(1);
								}
							}}
						>
							{screenPresets.map((item) => (
								<option value={item.id} key={item.id}>
									{item.label}
								</option>
							))}
						</Select>
					</label>
					<label htmlFor="screen-scale">
						Effective scale
						<Select
							id="screen-scale"
							value={scale}
							disabled={desktopDisabled}
							onChange={(event) => {
								const option = scales.find(
									(item) => String(item.value) === event.target.value,
								);
								if (option) setScale(option.value);
							}}
						>
							{scales.map((item) => (
								<option value={item.value} key={item.value}>
									{item.label}
								</option>
							))}
						</Select>
					</label>
					<label htmlFor="screen-zoom">
						Desktop page zoom
						<Select
							id="screen-zoom"
							value={zoom}
							disabled={desktopDisabled}
							onChange={(event) => {
								const option = zooms.find(
									(item) => String(item.value) === event.target.value,
								);
								if (option) setZoom(option.value);
							}}
						>
							{zooms.map((item) => (
								<option value={item.value} key={item.value}>
									{item.label}
								</option>
							))}
						</Select>
					</label>
					<label htmlFor="screen-window">
						Window width
						<Select
							id="screen-window"
							value={fraction}
							disabled={desktopDisabled}
							onChange={(event) => {
								const option = windows.find(
									(item) => String(item.value) === event.target.value,
								);
								if (option) setFraction(option.value);
							}}
						>
							{windows.map((item) => (
								<option value={item.value} key={item.value}>
									{item.label}
								</option>
							))}
						</Select>
					</label>
				</div>
				<div className="screens-estimate" role="status">
					<p className="eyebrow">Estimated CSS area, not a detected viewport</p>
					<p className="screens-estimate-value">
						{formatArea(area.width, area.height)}
					</p>
					<p className="muted">
						{formatArea(preset.panelWidth, preset.panelHeight)} physical pixels
						· {preset.label}
					</p>
				</div>
				<p className="muted">{preset.note}</p>
				{preset.mobile && (
					<p className="note">
						The phone preset uses a nominal 3× pixel mapping, not a
						user-selectable OS scale. Desktop zoom and split-window controls are
						disabled: mobile pinch zoom is a different mechanism. The estimated
						full area is not the usable browser viewport.
					</p>
				)}
			</div>
		</section>
	);
}
