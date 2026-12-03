import tokens from "virtual:token-catalog";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeading } from "../components/PageHeading";
import { useWorkbench } from "../components/Workbench";
import { fontStyleGroups } from "../content/fontStyles";
import stylesheet from "../styles/font-faces.css?url";

export const Route = createFileRoute("/tokens/typography/faces")({
	head: () => ({
		meta: [{ title: "Font faces — Design" }],
		links: [{ rel: "stylesheet", href: stylesheet }],
	}),
	component: FontFaces,
});

const defaultSample = "The shape of a thought.";
const ownedTokens = new Set(tokens.map((token) => token.name));
const faces = fontStyleGroups.flatMap((group) => group.faces);

function FontFaces() {
	const [sample, setSample] = useState(defaultSample);
	const { hydrated } = useWorkbench();
	return (
		<>
			<PageHeading number="02" title="Different shapes. Different voices.">
				A field guide to typefaces and the styles they belong to. These are
				reference examples—not a shortlist, and not changes to this site's
				fonts.
			</PageHeading>
			<section className="section" aria-labelledby="font-comparison-heading">
				<h2 id="font-comparison-heading">At a glance</h2>
				<label className="font-reference-controls">
					Compare the same words
					<input
						type="text"
						value={sample}
						maxLength={120}
						disabled={!hydrated}
						onChange={(event) => setSample(event.target.value)}
					/>
				</label>
				<p className="muted reading">
					All specimens use regular weight at the same sizes, with Latin fonts
					served locally. Differences in apparent size are part of the design:
					x-height and proportions vary.
				</p>
				<table className="font-comparison">
					<caption className="sr-only">Font face comparison</caption>
					<thead>
						<tr>
							<th scope="col">Face / style</th>
							<th scope="col">Same words, different face</th>
						</tr>
					</thead>
					<tbody>
						{faces.map((face) => (
							<tr key={face.token}>
								<th scope="row">
									<span className="font-comparison-name">{face.name}</span>
									<span className="font-comparison-style">{face.style}</span>
								</th>
								<td
									className="font-comparison-sample"
									style={{ fontFamily: `var(${face.token})` }}
								>
									{sample || defaultSample}
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</section>
			<div className="section">
				<aside className="note">
					<strong>A useful shorthand, not rigid boxes.</strong> Serif and sans
					describe letter construction. Monospaced describes spacing. Display
					describes intended use. A face can belong to more than one category. A
					typeface is the design; a font is a usable instance of it, such as
					Regular 400.
				</aside>
				<nav className="font-style-jumps" aria-label="Font styles">
					{fontStyleGroups.map((group) => (
						<a href={`#${group.id}`} key={group.id}>
							{group.title}
						</a>
					))}
				</nav>
			</div>
			{fontStyleGroups.map((group) => (
				<section
					id={group.id}
					className="font-style-group"
					key={group.id}
					aria-labelledby={`${group.id}-heading`}
				>
					<header>
						<h2 id={`${group.id}-heading`}>{group.title}</h2>
						<p className="muted">{group.description}</p>
					</header>
					<div className="font-face-grid">
						{group.faces.map((face) => {
							if (!ownedTokens.has(face.token))
								throw new Error(`Missing font reference token: ${face.token}`);
							return (
								<article className="font-face-card" key={face.token}>
									<header>
										<p className="eyebrow">{face.style}</p>
										<h3>{face.name}</h3>
										<p className="muted">{face.nugget}</p>
									</header>
									<div
										className="font-face-preview"
										style={{ fontFamily: `var(${face.token})` }}
									>
										<p className="font-face-sentence">
											{sample || defaultSample}
										</p>
										<p className="font-face-glyphs">
											Aa Bb Gg Rr &amp; 0123456789
										</p>
									</div>
									<dl>
										<dt>Look for</dt>
										<dd>{face.lookFor}</dd>
										<dt>Often useful for</dt>
										<dd>{face.use}</dd>
									</dl>
									<footer>
										<span>Regular / 400</span>
										<a href={`https://fontsource.org/fonts/${face.source}`}>
											Font details &amp; license ↗
										</a>
									</footer>
								</article>
							);
						})}
					</div>
				</section>
			))}
		</>
	);
}
