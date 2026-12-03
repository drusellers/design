import { createFileRoute, Link } from "@tanstack/react-router";
import { accessibilityPrinciples } from "../accessibility/principles";
import { PageHeading } from "../components/PageHeading";
import { AccessibilityDemo } from "../components/specimens/AccessibilityDemo";
import stylesheet from "../styles/accessibility.css?url";

export const Route = createFileRoute("/tokens/accessibility")({
	head: () => ({
		meta: [{ title: "Accessibility — Design" }],
		links: [{ rel: "stylesheet", href: stylesheet }],
	}),
	component: Accessibility,
});

function Accessibility() {
	return (
		<>
			<PageHeading
				number="09"
				title="Make the task possible in more than one way."
			>
				Accessibility is a foundation, not a special theme or a checklist at the
				end. Structure, readable content, keyboard behavior, and recovery should
				work together before decoration.
			</PageHeading>
			<section
				className="section"
				aria-labelledby="accessibility-foundation-heading"
			>
				<h2 id="accessibility-foundation-heading">
					Start with what someone needs to do.
				</h2>
				<section
					className="accessibility-table-scroll"
					aria-label="Scrollable accessibility foundation guide"
					// biome-ignore lint/a11y/noNoninteractiveTabindex: Keep the wide comparison keyboard-scrollable.
					tabIndex={0}
				>
					<table className="accessibility-table">
						<caption className="sr-only">
							Accessibility foundation and review prompts
						</caption>
						<thead>
							<tr>
								<th scope="col">Need</th>
								<th scope="col">Design for</th>
								<th scope="col">How to check</th>
							</tr>
						</thead>
						<tbody>
							{accessibilityPrinciples.map((item) => (
								<tr key={item.need}>
									<th scope="row">{item.need}</th>
									<td>{item.foundation}</td>
									<td>{item.check}</td>
								</tr>
							))}
						</tbody>
					</table>
				</section>
				<p className="note reading">
					<strong>A passing scan is evidence, not certification.</strong> Our
					reference is WCAG 2.2 AA. An automated tool cannot confirm that a task
					makes sense, a reading order is useful, or a screen reader announces
					changes well.
				</p>
			</section>
			<AccessibilityDemo />
			<section
				className="section reading"
				aria-labelledby="accessibility-focus-heading"
			>
				<h2 id="accessibility-focus-heading">Focus follows the task.</h2>
				<ul className="accessibility-checklist">
					<li>
						Use the skip link to bypass repeated navigation. Every page needs a
						meaningful title, one main landmark, and an understandable heading
						outline.
					</li>
					<li>
						Don't remove an outline without providing a visible replacement.
						Keep focus inside the visible, scrollable area—not under a fixed
						overlay.
					</li>
					<li>
						Opening a disclosure normally leaves focus on its trigger. A dialog
						is a different pattern with different focus responsibilities.
					</li>
					<li>
						When dismissal removes a focused control, restore a sensible
						destination. When navigation changes the page, give keyboard and
						assistive-technology users a useful starting point.
					</li>
				</ul>
				<p>
					Targets should be comfortable, not merely legal. WCAG 2.2 AA's
					target-size criterion uses a 24 CSS px minimum with exceptions,
					including qualifying spacing and inline text links. Our default
					buttons aim larger; don't turn that into a claim that every inline
					link must be 44 px tall.
				</p>
			</section>
			<section
				className="section reading"
				aria-labelledby="accessibility-adapt-heading"
			>
				<h2 id="accessibility-adapt-heading">
					Let people change the conditions.
				</h2>
				<ul className="accessibility-checklist">
					<li>
						<strong>Text:</strong> enlarge to 200%, use a preferred font, and
						apply text spacing. No clipped labels, overlapping content, or loss
						of actions.
					</li>
					<li>
						<strong>Reflow:</strong> at 320 CSS px, prose and controls stack.
						Wide comparison tables can scroll in a labeled, keyboard-reachable
						region rather than widening the whole page.
					</li>
					<li>
						<strong>Contrast:</strong> check actual combinations in all themes.
						Normal text needs 4.5:1; qualifying large text needs 3:1. Necessary
						component boundaries and state indicators need 3:1 against adjacent
						colors. Decorative rules have a different job.
					</li>
					<li>
						<strong>Forced colors:</strong> allow system colors to replace the
						palette. Preserve words, outlines, native indicators, and meaningful
						borders. Avoid broad forced-color-adjust overrides.
					</li>
					<li>
						<strong>Motion:</strong> no task should depend on animation. Respect
						reduced-motion preferences when motion is added; keep the state
						change understandable without it.
					</li>
				</ul>
				<p>
					Large text means at least 24 CSS px, or roughly 18.67 CSS px when
					bold. A heading tag or semibold weight alone does not qualify for the
					lower contrast threshold.
				</p>
				<p className="muted">
					A narrow viewport is a reflow test, not proof of real 400% browser
					zoom. Doubling root text size is text-enlargement coverage, not a
					substitute for testing an actual browser's zoom behavior.
				</p>
			</section>
			<section
				className="section reading"
				aria-labelledby="accessibility-review-heading"
			>
				<h2 id="accessibility-review-heading">
					What the workbench pass can—and cannot—claim.
				</h2>
				<p>
					Automated route scans and browser interaction checks cover semantics,
					detectable contrast issues, keyboard flows, reflow, text enlargement,
					and emulated system preferences. Existing form, table, and feedback
					tests also exercise errors, recovery, and focus restoration.
				</p>
				<p className="note">
					<strong>Still requires a human pass:</strong> VoiceOver with Safari,
					another screen reader/browser combination, actual zoom and OS
					high-contrast behavior, and task testing with disabled users. No
					manual screen-reader certification is claimed.
				</p>
				<p className="muted">
					Review scope, fixes, exceptions, and pending human checks are recorded
					in <code>docs/accessibility-review.md</code>. Run{" "}
					<code>npm run test:a11y</code> to refresh the automated evidence.
				</p>
				<div className="accessibility-actions">
					<Link className="control-link" to="/patterns/forms">
						Check a complete form →
					</Link>
					<Link className="control-link" to="/patterns/feedback">
						Check announcements and recovery →
					</Link>
				</div>
				<p>
					<a className="control-link" href="https://www.w3.org/TR/WCAG22/">
						WCAG 2.2 reference ↗
					</a>
				</p>
			</section>
		</>
	);
}
