import { useEffect, useRef, useState } from "react";
import { contrastRatio, type Rgb } from "../../tokens/contrast";

function renderedRgb(color: string): Rgb {
	const canvas = document.createElement("canvas");
	canvas.width = 1;
	canvas.height = 1;
	const context = canvas.getContext("2d", { willReadFrequently: true });
	if (!context) throw new Error("Canvas unavailable");
	// Let the browser convert OKLCH to rendered sRGB; don't parse color strings ourselves.
	context.fillStyle = color;
	context.fillRect(0, 0, 1, 1);
	const pixel = context.getImageData(0, 0, 1, 1).data;
	return [pixel[0], pixel[1], pixel[2]];
}

function ContrastExample({ pairing }: { pairing: "correct" | "incorrect" }) {
	const ref = useRef<HTMLDivElement>(null);
	const [result, setResult] = useState("Measuring rendered contrast…");
	useEffect(() => {
		if (!ref.current) return;
		try {
			const style = getComputedStyle(ref.current);
			const ratio = contrastRatio(
				renderedRgb(style.color),
				renderedRgb(style.backgroundColor),
			);
			let verdict = "below 4.5:1 for normal text";
			if (ratio >= 4.5) verdict = "meets 4.5:1 for normal text";
			setResult(`${ratio.toFixed(2)}:1 — ${verdict}`);
		} catch {
			setResult("Contrast measurement unavailable in this browser.");
		}
	}, []);
	let title = "Paired foreground";
	if (pairing === "incorrect") title = "Deliberately wrong foreground";
	return (
		<div className="surface-contrast-example">
			<p className="surface-example-label">{title}</p>
			<div
				className="surface-contrast-patch"
				data-pairing={pairing}
				ref={ref}
				aria-hidden="true"
			>
				Can you read this comfortably?
			</div>
			<p className="surface-contrast-result" role="status">
				{result}
			</p>
		</div>
	);
}

export function SurfaceComposition({ theme }: { theme: "light" | "dark" }) {
	return (
		<article
			className="surface-theme surface-plane"
			data-theme={theme}
			data-surface="0"
			aria-label={`${theme} surface composition`}
		>
			<header>
				<h3>{theme} mode</h3>
				<p className="surface-secondary">
					An independent theme—not an inverted screenshot.
				</p>
			</header>
			<div className="surface-scene">
				<p className="surface-example-label">0 / Page</p>
				<section className="surface-plane surface-panel" data-surface="1">
					<p className="surface-example-label">1 / Panel</p>
					<h3>Project notes</h3>
					<p className="surface-secondary">
						The panel establishes primary text, secondary text, and a border.
					</p>
					<div className="surface-plane surface-inset" data-surface="0">
						<span className="surface-example-label">
							0 / Inset field specimen
						</span>
						<p>A quieter place to write.</p>
					</div>
					<div className="surface-plane surface-raised" data-surface="2">
						<span className="surface-example-label">2 / Raised region</span>
						<p className="surface-secondary">
							Related content, separated from the panel.
						</p>
					</div>
					<aside
						className="surface-plane surface-popover"
						data-surface="3"
						aria-label={`${theme} static floating popover specimen`}
					>
						<p className="surface-example-label">3 / Floating popover</p>
						<p>Keep this note handy.</p>
						<p className="surface-secondary">
							Its foreground follows its own surface.
						</p>
					</aside>
				</section>
			</div>
		</article>
	);
}

export function SurfaceExperiments({ theme }: { theme: "light" | "dark" }) {
	return (
		<article
			className="surface-theme surface-plane"
			data-theme={theme}
			data-surface="1"
			aria-label={`${theme} color experiments`}
		>
			<h3>{theme} mode</h3>
			<section className="surface-experiment">
				<h4>Same gray. Different surroundings.</h4>
				<div className="surface-perception" aria-hidden="true">
					<span>Aa</span>
					<span className="surface-gray-chip" />
				</div>
				<p className="surface-secondary">
					Both the letters and chip use <code>--surface-demo-gray</code>. Their
					value is identical in both themes; only the surrounding surface
					changes.
				</p>
			</section>
			<section className="surface-experiment">
				<h4>Opaque versus translucent</h4>
				<div className="surface-fill-pair" aria-hidden="true">
					<div className="surface-opaque" />
					<div className="surface-translucent" />
				</div>
				<div className="surface-fill-labels">
					<p>Opaque white</p>
					<p>White at 8%</p>
				</div>
				<p className="surface-secondary">
					Opaque white stays white. The translucent fill composites with the
					surface underneath, producing a different rendered color.
				</p>
			</section>
			<section className="surface-experiment">
				<h4>A pairing is a contract.</h4>
				<ContrastExample pairing="correct" />
				<ContrastExample pairing="incorrect" />
				<p className="surface-secondary">
					The faint sample is intentionally unsuitable and carries no essential
					information. Ratios measure these opaque foreground/background pairs
					in rendered sRGB—not every state of the component.
				</p>
			</section>
		</article>
	);
}
