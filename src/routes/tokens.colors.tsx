import tokens from "virtual:token-catalog";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeading } from "../components/PageHeading";
import stylesheet from "../styles/colors.css?url";
import type { Theme } from "../themes/preference";

export const Route = createFileRoute("/tokens/colors")({
	head: () => ({
		meta: [{ title: "Colors & meaning — Design" }],
		links: [{ rel: "stylesheet", href: stylesheet }],
	}),
	component: Colors,
});

// Teaching copy and role names only. All color values come from CSS.
const intents = [
	{
		role: "info",
		label: "Information",
		hue: "Blue",
		symbol: "i",
		meaning: "Useful context, not a problem.",
		example: "The next review is on Monday. No action is required.",
	},
	{
		role: "success",
		label: "Success",
		hue: "Green",
		symbol: "✓",
		meaning: "A confirmed positive outcome.",
		example: "Your changes were saved. The team can see the update.",
	},
	{
		role: "warning",
		label: "Warning",
		hue: "Yellow / amber",
		symbol: "!",
		meaning: "A risk or condition that needs attention.",
		example: "Sharing is paused. You can still save your work locally.",
	},
	{
		role: "danger",
		label: "Danger / error",
		hue: "Red",
		symbol: "×",
		meaning: "A failure, blocking problem, or destructive consequence.",
		example: "The save failed. Your edits remain here; try again.",
	},
	{
		role: "neutral",
		label: "Neutral",
		hue: "Gray / theme neutral",
		symbol: "○",
		meaning: "Ordinary status without a positive or negative judgment.",
		example: "Draft. This review has not been submitted yet.",
	},
];

const themes: { value: Theme; label: string }[] = [
	{ value: "light", label: "Light" },
	{ value: "dark", label: "Dark" },
	{ value: "solarized-light", label: "Solarized light" },
	{ value: "solarized-dark", label: "Solarized dark" },
	{ value: "dtools", label: "dtools" },
];

function IntentSamples({ compact = false }: { compact?: boolean }) {
	return (
		<ul className="color-samples" data-compact={compact}>
			{intents.map((intent) => (
				<li
					key={intent.role}
					className="color-sample"
					data-color-intent={intent.role}
					style={{
						backgroundColor: `var(--color-${intent.role}-bg)`,
						color: `var(--color-${intent.role}-fg)`,
						borderColor: `var(--color-${intent.role}-border)`,
					}}
				>
					<span className="color-symbol" aria-hidden="true">
						{intent.symbol}
					</span>
					<div>
						<strong>{intent.label}</strong>
						{!compact && (
							<>
								<p>
									{intent.hue} — {intent.meaning}
								</p>
								<p>{intent.example}</p>
								<code>--color-{intent.role}-bg / fg / border</code>
							</>
						)}
					</div>
				</li>
			))}
		</ul>
	);
}

function Colors() {
	const vocabulary = tokens.filter(
		(token) => token.selector === ":root" && token.group === "Color / Intent",
	);
	return (
		<>
			<PageHeading
				number="16"
				title="Color carries meaning, not the whole message."
			>
				Blue informs. Green confirms. Yellow warns. Red signals danger. Gray
				stays neutral. Name the job in a token; let the theme choose the color.
			</PageHeading>
			<section className="section" aria-labelledby="color-conventions-heading">
				<h2 id="color-conventions-heading">
					A familiar language, not a universal law.
				</h2>
				<div className="reading">
					<p>
						Bootstrap helped popularize contextual names such as info, success,
						warning, danger, and secondary: blue-ish information, green success,
						yellow warnings, red danger, and gray secondary treatments. Exact
						hues vary by version and theme; info is often cyan, not primary
						blue.
					</p>
					<p>
						Tailwind provides blue, green, yellow/amber, red, and gray palettes,
						but does not assign those semantic meanings for you. A utility such
						as <code>bg-red-500</code> names a pigment, not a purpose. We keep
						the useful convention and add our own theme-aware semantic layer.
					</p>
					<p>
						These associations are learned and contextual, not universal across
						cultures or domains. A brand accent or primary action is not
						automatically information; a secondary action is not disabled.
						Neutral means unjudged, not unavailable.
					</p>
				</div>
				<p className="muted reading">
					References:{" "}
					<a href="https://getbootstrap.com/docs/5.3/customize/color/">
						Bootstrap theme colors
					</a>
					{" · "}
					<a href="https://tailwindcss.com/docs/colors">Tailwind colors</a>.
				</p>
			</section>
			<section className="section" aria-labelledby="color-live-heading">
				<h2 id="color-live-heading">Five roles in the current theme.</h2>
				<p className="muted reading">
					Change Theme in the workbench header. These are static color
					specimens, not live alerts or controls. The words and symbols still
					explain the meaning when hue is hard to distinguish.
				</p>
				<div className="color-current">
					<IntentSamples />
				</div>
			</section>
			<section className="section" aria-labelledby="color-themes-heading">
				<h2 id="color-themes-heading">Same meaning. Different surroundings.</h2>
				<p className="muted reading">
					Each theme owns all fifteen mappings. Dark themes use lighter text on
					deep tinted backgrounds; light themes use darker ink on pale fills.
					Warning text may be ochre rather than bright yellow so it stays
					readable. Neutral follows the palette: cool gray or warm paper. dtools
					uses charcoal gray to keep neutral separate from green success. System
					resolves to Light or Dark; it is not a sixth palette.
				</p>
				<div className="color-theme-list">
					{themes.map((theme) => (
						<section
							className="color-theme"
							data-theme={theme.value}
							key={theme.value}
							aria-label={`${theme.label} intent colors`}
						>
							<h3>{theme.label}</h3>
							<IntentSamples compact />
						</section>
					))}
				</div>
			</section>
			<section className="section" aria-labelledby="color-contract-heading">
				<h2 id="color-contract-heading">
					Tokens first. Control treatments later.
				</h2>
				<div className="reading">
					<p>
						Primitives describe pigments. <code>--color-info-bg</code>,
						<code> --color-info-fg</code>, and <code>--color-info-border</code>
						form a matched semantic set. Keep the foreground with its
						background; don't assume it works on every surface or invert the
						pair for a button.
					</p>
					<p>
						Feedback already aliases these roles:{" "}
						<code>--feedback-error-fg</code>
						{" → "}
						<code>--color-danger-fg</code>. Error describes what happened;
						danger can also describe what an action would do. Color does not
						choose announcement urgency, move focus, or resolve a problem.
					</p>
					<p>
						Later, controls can map intent into their own default, hover,
						pressed, focus, and disabled roles. This foundation does not add
						colored button variants or change existing controls. A destructive
						action will still need an explicit label and appropriate safeguards.
					</p>
					<p>
						Aim for at least 4.5:1 for ordinary text on its paired background,
						and 3:1 for a boundary when it is needed to identify a component or
						state. Color alone never carries essential meaning. Theme changes,
						color-vision differences, and forced colors must not erase the
						message.
					</p>
				</div>
				<dl className="color-token-list">
					{vocabulary.map((token) => (
						<div key={token.id}>
							<dt>
								<code>{token.name}</code>
							</dt>
							<dd>
								<code>{token.value}</code>
							</dd>
						</div>
					))}
				</dl>
				<p className="muted reading">
					These are authored default aliases, not computed values for the active
					theme.
				</p>
				<p>
					<Link to="/tokens">
						Inspect all declarations and theme overrides →
					</Link>
				</p>
				<p>
					<Link to="/patterns/feedback">
						See feedback placement and behavior →
					</Link>
				</p>
			</section>
		</>
	);
}
