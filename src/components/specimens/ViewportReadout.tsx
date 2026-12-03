import { useEffect, useState } from "react";
import { formatArea } from "../../screens/screenSizes";

interface ViewportSnapshot {
	width: number;
	height: number;
	dpr: number;
	contentWidth: number;
	rem: number;
	visual: { width: number; height: number; scale: number } | null;
}
const number = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 });

export function ViewportReadout() {
	const [snapshot, setSnapshot] = useState<ViewportSnapshot | null>(null);
	useEffect(() => {
		let frame = 0;
		let resolution: MediaQueryList | undefined;
		function measure() {
			const visual = window.visualViewport;
			const next: ViewportSnapshot = {
				width: window.innerWidth,
				height: window.innerHeight,
				dpr: window.devicePixelRatio,
				contentWidth:
					document.getElementById("content")?.getBoundingClientRect().width ??
					0,
				rem: Number.parseFloat(
					getComputedStyle(document.documentElement).fontSize,
				),
				visual: null,
			};
			if (visual)
				next.visual = {
					width: visual.width,
					height: visual.height,
					scale: visual.scale,
				};
			setSnapshot((current) => {
				if (
					current &&
					current.width === next.width &&
					current.height === next.height &&
					current.dpr === next.dpr &&
					current.contentWidth === next.contentWidth &&
					current.rem === next.rem &&
					current.visual?.width === next.visual?.width &&
					current.visual?.height === next.visual?.height &&
					current.visual?.scale === next.visual?.scale
				)
					return current;
				return next;
			});
		}
		function schedule() {
			cancelAnimationFrame(frame);
			frame = requestAnimationFrame(measure);
		}
		function watchResolution() {
			resolution?.removeEventListener("change", onResolution);
			resolution = window.matchMedia(
				`(resolution: ${window.devicePixelRatio}dppx)`,
			);
			resolution.addEventListener("change", onResolution);
		}
		function onResolution() {
			schedule();
			watchResolution();
		}
		const observer = new ResizeObserver(schedule);
		const main = document.getElementById("content");
		if (main) observer.observe(main);
		observer.observe(document.documentElement);
		window.addEventListener("resize", schedule);
		window.visualViewport?.addEventListener("resize", schedule);
		watchResolution();
		measure();
		return () => {
			cancelAnimationFrame(frame);
			observer.disconnect();
			resolution?.removeEventListener("change", onResolution);
			window.removeEventListener("resize", schedule);
			window.visualViewport?.removeEventListener("resize", schedule);
		};
	}, []);

	let layout = "Read in browser";
	let visual = "Read in browser";
	let ratio = "Read in browser";
	let content = "Read in browser";
	let rem = "Read in browser";
	let pinch = "Read in browser";
	if (snapshot) {
		layout = formatArea(snapshot.width, snapshot.height);
		ratio = `${number.format(snapshot.dpr)}×`;
		content = `${number.format(snapshot.contentWidth)} CSS px`;
		rem = `${number.format(snapshot.rem)} CSS px`;
		visual = "Not exposed by this browser";
		pinch = "Not exposed by this browser";
		if (snapshot.visual) {
			visual = `${number.format(snapshot.visual.width)} × ${number.format(snapshot.visual.height)}`;
			pinch = `${number.format(snapshot.visual.scale)}×`;
		}
	}
	return (
		<section className="section" aria-labelledby="screen-live-heading">
			<h2 id="screen-live-heading">What this window actually gives us.</h2>
			<p className="muted reading">
				Resize the window, change page zoom, or move it between displays. These
				are browser measurements—not a claim about your monitor model. They
				update without announcing every resize to a screen reader.
			</p>
			<dl className="screens-readout">
				<div>
					<dt>Layout viewport · CSS px</dt>
					<dd data-reading="layout">{layout}</dd>
				</div>
				<div>
					<dt>Visual viewport · CSS px</dt>
					<dd data-reading="visual">{visual}</dd>
				</div>
				<div>
					<dt>Device pixel ratio</dt>
					<dd data-reading="dpr">{ratio}</dd>
				</div>
				<div>
					<dt>Available content here</dt>
					<dd data-reading="content">{content}</dd>
				</div>
				<div>
					<dt>1 rem right now</dt>
					<dd data-reading="rem">{rem}</dd>
				</div>
				<div>
					<dt>Visual viewport scale</dt>
					<dd data-reading="pinch">{pinch}</dd>
				</div>
			</dl>
			<p className="note">
				<strong>DPR isn't a device name.</strong> Device pixel ratio can reflect
				both display scaling and desktop page zoom. Mobile pinch zoom usually
				changes the visual viewport, not the layout viewport. This page cannot
				reliably infer native panel resolution, physical inches, OS scale, or
				the page-zoom percentage from these values.
			</p>
		</section>
	);
}
