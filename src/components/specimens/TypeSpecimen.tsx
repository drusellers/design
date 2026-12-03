import tokens from "virtual:token-catalog";

const roles = [
	{
		name: "heading",
		sample: "A clear place to begin.",
		use: "Page titles, section headings, and card titles. Sentence case.",
	},
	{
		name: "body",
		sample:
			"A good system makes everyday decisions easier, leaving room for the decisions that deserve attention.",
		use: "Paragraphs and the text people spend time reading.",
	},
	{
		name: "ui",
		sample: "Save changes · Preview · Cancel",
		use: "Buttons, form labels, navigation, tabs, and table headers.",
	},
	{
		name: "micro",
		sample: "Updated a few minutes ago · Optional",
		use: "Captions, helper text, timestamps, and metadata.",
	},
	{
		name: "numeric",
		sample: "1,284.50 / 12,000.00 / 98.76",
		use: "Tabular figures for comparable quantities. Right-align numeric columns.",
	},
	{
		name: "code",
		sample: "--space-stack: var(--space-4);",
		use: "Code, identifiers, and values someone might copy or retype.",
	},
];

export function TypeSpecimen() {
	const sizes = tokens.filter(
		(token) =>
			token.group === "Typography / Size" && !token.name.includes("--", 2),
	);
	const weights = tokens.filter(
		(token) => token.group === "Typography / Weight",
	);

	return (
		<>
			<section className="section">
				<h2>Roles, not font names.</h2>
				<p className="muted reading">
					One sans slot and one mono slot for now. The roles stay stable when
					the actual typefaces change.
				</p>
				<div className="role-list">
					{roles.map((role) => (
						<article className="role-row" key={role.name}>
							<div>
								<h3>{role.name}</h3>
								<code>--font-{role.name}</code>
								<p className="muted">{role.use}</p>
							</div>
							<p
								className={`role-sample role-${role.name}`}
								style={{
									fontFamily: `var(--font-${role.name})`,
									fontWeight: `var(--weight-${role.name})`,
								}}
							>
								{role.sample}
							</p>
						</article>
					))}
				</div>
			</section>
			<section className="section">
				<h2>The size scale</h2>
				<p className="muted">
					Size, leading, and tracking are read from CSS together. Scroll a
					specimen if it exceeds its available space.
				</p>
				<div className="size-list">
					{sizes.map((token) => (
						<article className="size-row" key={token.id}>
							<div>
								<code>{token.name}</code>
								<span className="muted">{token.value}</span>
							</div>
							<section
								className="type-preview"
								// biome-ignore lint/a11y/noNoninteractiveTabindex: Keyboard scrolling for overflowing specimens.
								tabIndex={0}
								aria-label={`Sample for ${token.name}`}
							>
								<p
									style={{
										fontSize: `var(${token.name})`,
										lineHeight: `var(${token.name}--line-height)`,
										letterSpacing: `var(${token.name}--letter-spacing)`,
									}}
								>
									Design is a series of decisions.
								</p>
							</section>
						</article>
					))}
				</div>
				<p className="note">
					The 10px / xxs step is reserved for short badges and tags—never
					sentences or essential instructions.
				</p>
			</section>
			<section className="section">
				<h2>Weight with purpose</h2>
				<div className="weight-grid">
					{weights.map((token) => (
						<article className="panel" key={token.id}>
							<code>
								{token.name} · {token.value}
							</code>
							<p
								className="weight-sample"
								style={{ fontWeight: `var(${token.name})` }}
							>
								Aa / 0123
							</p>
							{token.description && (
								<p className="muted">{token.description}</p>
							)}
						</article>
					))}
				</div>
			</section>
			<section className="section" aria-labelledby="tracking-heading">
				<h2 id="tracking-heading">Tracking / letter spacing</h2>
				<p className="muted reading">
					Tracking adjusts spacing across a passage of text. CSS calls it
					letter-spacing; kerning instead adjusts specific pairs of letters.
					Compare the same text, size, and leading with only tracking changed.
				</p>
				<div className="density-grid">
					{["display", "reading", "label"].map((tracking) => (
						<article className="panel" key={tracking}>
							<h3>{tracking} tracking</h3>
							<code>--tracking-{tracking}</code>
							<div
								className="rhythm-sample tracking-sample"
								style={{ letterSpacing: `var(--tracking-${tracking})` }}
							>
								<RhythmText />
							</div>
						</article>
					))}
				</div>
				<p className="note">
					Slightly negative tracking can suit large headings; positive tracking
					can open up short uppercase labels. Reading text usually needs little
					or no adjustment. These are comparisons, not a rule for every font.
					Use em units so spacing scales with the text, and never use tracking
					to force a passage to fit.
				</p>
			</section>
			<section className="section" aria-labelledby="leading-heading">
				<h2 id="leading-heading">Leading / line spacing</h2>
				<p className="muted reading">
					Leading (pronounced “ledding”) is the distance between text baselines.
					In CSS, line-height sets the line box; “line spacing” describes the
					same adjustment. Compare identical text at the same size and measure.
				</p>
				<div className="density-grid">
					{["tight", "reading"].map((leading) => (
						<article className="panel" key={leading}>
							<h3>{leading} leading</h3>
							<code>--leading-{leading}</code>
							<div
								className="rhythm-sample"
								style={{ lineHeight: `var(--leading-${leading})` }}
							>
								<RhythmText />
							</div>
						</article>
					))}
				</div>
				<p className="note">
					Tighter leading can suit short headings. Longer passages usually need
					more breathing room. Use unitless line-height so it scales with font
					size; check the actual face and line length, not just the number.
				</p>
			</section>
			<section className="section" aria-labelledby="paragraph-spacing-heading">
				<h2 id="paragraph-spacing-heading">Space between paragraphs</h2>
				<p className="muted reading">
					Paragraph spacing separates thoughts, not lines. Here the leading
					stays the same; only the gap between paragraphs changes. Use CSS
					margins rather than empty paragraphs or repeated line breaks.
				</p>
				<div className="density-grid">
					{["compact", "reading"].map((spacing) => (
						<article className="panel" key={spacing}>
							<h3>{spacing} paragraph spacing</h3>
							<code>--paragraph-space-{spacing}</code>
							<div
								className="rhythm-sample"
								style={{ gap: `var(--paragraph-space-${spacing})` }}
							>
								<RhythmText />
							</div>
						</article>
					))}
				</div>
			</section>
			<section className="section reading">
				<p className="eyebrow">In context</p>
				<h2>Clarity is a feature.</h2>
				<p>
					A useful type system distinguishes the things people need to scan from
					the things they need to read. It does that with a small set of
					purposeful choices, not a different treatment for every element.
				</p>
				<p>
					The font face can evolve. Hierarchy, rhythm, and readable measure
					should survive the change.
				</p>
				<p className="role-micro muted">
					System fonts are temporary. The relationships are the work.
				</p>
			</section>
		</>
	);
}

function RhythmText() {
	return (
		<>
			<p>
				Reading has a rhythm. Enough room between lines helps the eye find its
				way from the end of one line to the beginning of the next. The words
				stay the same, but the effort can change.
			</p>
			<p>
				A new paragraph begins a new thought. Give it a clear pause without
				making it feel disconnected from the passage before it.
			</p>
		</>
	);
}
