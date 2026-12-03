/** Editorial context only; actual font stacks live in the CSS token catalog. */
export interface FontStyle {
	token: string;
	name: string;
	style: string;
	nugget: string;
	lookFor: string;
	use: string;
	source: string;
}
export const fontStyleGroups: {
	id: string;
	title: string;
	description: string;
	faces: FontStyle[];
}[] = [
	{
		id: "sans",
		title: "Sans serif",
		description:
			"Without serifs—the small finishing strokes at the ends of letters. The absence of those strokes doesn't make all sans faces alike.",
		faces: [
			{
				token: "--font-face-inter",
				name: "Inter",
				style: "Neo-grotesque sans",
				nugget:
					"A more systematic descendant of early grotesque sans faces. Relatively even strokes and restrained shapes keep the texture steady.",
				lookFor:
					"The double-storey a, tall lowercase letters, and economical, largely unmodulated strokes.",
				use: "Interfaces, navigation, and information-heavy layouts where the content should lead.",
				source: "inter",
			},
			{
				token: "--font-face-outfit",
				name: "Outfit",
				style: "Geometric sans",
				nugget:
					"Built around simple geometric forms. Circles and clean construction give the letters a deliberate, architectural rhythm.",
				lookFor:
					"The nearly circular o and the single-storey a. Compare their construction with Inter.",
				use: "Brand-led headings, short statements, and layouts that want a clear geometric voice.",
				source: "outfit",
			},
			{
				token: "--font-face-source-sans",
				name: "Source Sans 3",
				style: "Humanist sans",
				nugget:
					"Sans-serif forms informed by handwriting and traditional letter proportions. Variation and open shapes make the construction feel less mechanical.",
				lookFor:
					"Open counters and apertures—the enclosed spaces and openings inside letters—and varied character widths.",
				use: "Reading-heavy interfaces, help content, and approachable editorial work.",
				source: "source-sans-3",
			},
		],
	},
	{
		id: "serif",
		title: "Serif",
		description:
			"Finishing strokes, changes in stroke thickness, and the angle of a letter's stress create very different textures within this family.",
		faces: [
			{
				token: "--font-face-garamond",
				name: "EB Garamond",
				style: "Old-style serif",
				nugget:
					"Rooted in Renaissance book typography and the broad-nib pen. Moderate stroke contrast and slanted stress give it an organic, calligraphic rhythm.",
				lookFor:
					"Bracketed serifs that curve into the stems, angled stress in rounded letters, and a relatively small lowercase body.",
				use: "Essays, books, and reflective long-form writing with a traditional reading texture.",
				source: "eb-garamond",
			},
			{
				token: "--font-face-baskerville",
				name: "Libre Baskerville",
				style: "Transitional serif",
				nugget:
					"A bridge between old-style and modern serifs: more stroke contrast, more upright stress, and sharper details without abandoning the bookish foundation.",
				lookFor:
					"More vertical stress and a crisper thick–thin contrast than Garamond. This interpretation is tuned for screen reading.",
				use: "Editorial paragraphs, essays, and headings that want authority without extreme delicacy.",
				source: "libre-baskerville",
			},
			{
				token: "--font-face-bodoni",
				name: "Bodoni Moda",
				style: "Didone / modern serif",
				nugget:
					"Here, modern names a historical style—not simply a new font. Dramatic thick–thin contrast, vertical stress, and fine serifs create a precise silhouette.",
				lookFor:
					"Hairline serifs, heavy vertical stems, and the abrupt jump between thick and thin strokes.",
				use: "Large editorial headlines and expressive display work. Check the hairlines carefully at small sizes.",
				source: "bodoni-moda",
			},
			{
				token: "--font-face-slab",
				name: "Roboto Slab",
				style: "Slab serif",
				nugget:
					"Substantial, block-like serifs replace the delicate finishing strokes of other serif styles. Slabs can feel sturdy, industrial, or friendly depending on their construction.",
				lookFor:
					"The weight of the serifs themselves. They have a structural presence rather than reading as hairline details.",
				use: "Strong headings, labels, and editorial treatments that need a grounded, robust voice.",
				source: "roboto-slab",
			},
		],
	},
	{
		id: "other",
		title: "Other ways to describe a face",
		description:
			"These labels describe spacing, gesture, or intended use rather than a single historical lineage. They overlap with the categories above.",
		faces: [
			{
				token: "--font-face-mono",
				name: "IBM Plex Mono",
				style: "Monospaced",
				nugget:
					"Every character occupies the same advance width. Monospacing is a spacing rule, not a promise that a face is sans serif or purely technical.",
				lookFor:
					"The i and W take up equal horizontal space. Compare 0 / O and 1 / l / I.",
				use: "Code, identifiers, and aligned text. Ordinary numeric tables usually need tabular figures, not an entirely monospaced font.",
				source: "ibm-plex-mono",
			},
			{
				token: "--font-face-handwritten",
				name: "Caveat",
				style: "Handwritten",
				nugget:
					"Letters evoke the movement and irregularity of a hand-drawn mark. Unlike a formal connected script, this face keeps a loose, casual, note-like character.",
				lookFor:
					"Changing angles, informal joins, and a less rigid baseline. The irregularity is part of the voice.",
				use: "Annotations, personal notes, and short expressive moments—not dense interface copy.",
				source: "caveat",
			},
			{
				token: "--font-face-display",
				name: "Bebas Neue",
				style: "Display / condensed sans",
				nugget:
					"Display describes a job: making an impact at large sizes. This example uses tall, narrow, uppercase forms; other display faces can be serif, decorative, or handwritten.",
				lookFor:
					"Condensed proportions and a strongly vertical rhythm. The uppercase design is intentional, not a CSS text transform.",
				use: "Posters, short headlines, and oversized titles. Don't ask it to do the job of a paragraph face.",
				source: "bebas-neue",
			},
		],
	},
];
