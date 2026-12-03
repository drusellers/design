import { createFileRoute, Link } from "@tanstack/react-router";
import {
	FeedbackAnnouncements,
	useFeedbackAnnouncements,
} from "../components/feedback/FeedbackAnnouncements";
import { PageHeading } from "../components/PageHeading";
import { ImmediateSwitchDemo } from "../components/specimens/ImmediateSwitchDemo";
import { SelectionPreferencesDemo } from "../components/specimens/SelectionPreferencesDemo";
import { SelectionStates } from "../components/specimens/SelectionStates";
import stylesheet from "../styles/selection.css?url";

export const Route = createFileRoute("/selection")({
	head: () => ({
		meta: [{ title: "Selection controls — Design" }],
		links: [{ rel: "stylesheet", href: stylesheet }],
	}),
	component: Selection,
});
const comparisons = [
	{
		control: "Checkbox",
		model: "Independent yes/no; one item or several.",
		use: "A small visible set of options that can be combined.",
		commit:
			"Immediate or staged. State the behavior; don't hide a submit behind checking.",
	},
	{
		control: "Radio group",
		model: "One choice from a set.",
		use: "A short set worth comparing without opening a menu.",
		commit:
			"Selection isn't submission. Provide an explicit None option if it is a valid answer.",
	},
	{
		control: "Switch",
		model: "Binary On/Off; never mixed.",
		use: "A setting with a clear on/off meaning, usually applied immediately.",
		commit:
			"Explain the effect and whether it is saved. Prefer a checkbox when the boolean is part of a staged form.",
	},
	{
		control: "Select",
		model: "One choice from a longer or secondary set.",
		use: "Save space when seeing every option isn't important.",
		commit:
			"Keep native menu and keyboard behavior. A searchable combobox is a different pattern.",
	},
];
function Selection() {
	const { announcement, announce } = useFeedbackAnnouncements();
	return (
		<>
			<FeedbackAnnouncements announcement={announcement} />
			<PageHeading
				number="03"
				category="Components"
				title="Make the choice—and its effect—clear."
			>
				One option, several options, or a binary setting? Choose the control by
				the decision model, then explain when the change takes effect.
				Selection, focus, disabled state, and saved state are different things.
			</PageHeading>
			<section
				className="section"
				aria-labelledby="selection-comparison-heading"
			>
				<h2 id="selection-comparison-heading">
					Choose the model before the widget.
				</h2>
				<section
					className="selection-table-scroll"
					aria-label="Scrollable selection control guide"
					// biome-ignore lint/a11y/noNoninteractiveTabindex: Keep the comparison keyboard-scrollable.
					tabIndex={0}
				>
					<table className="selection-comparison">
						<caption className="sr-only">Choosing a selection control</caption>
						<thead>
							<tr>
								<th scope="col">Control</th>
								<th scope="col">Decision model</th>
								<th scope="col">Prefer when</th>
								<th scope="col">Commit behavior</th>
							</tr>
						</thead>
						<tbody>
							{comparisons.map((item) => (
								<tr key={item.control}>
									<th scope="row">{item.control}</th>
									<td>{item.model}</td>
									<td>{item.use}</td>
									<td>{item.commit}</td>
								</tr>
							))}
						</tbody>
					</table>
				</section>
				<p className="note reading">
					Keep labels stable and explicit. A selected option isn't proof that a
					preference is saved. Don't unexpectedly change context or submit when
					someone changes a choice.
				</p>
			</section>
			<SelectionPreferencesDemo announce={announce} />
			<ImmediateSwitchDemo announce={announce} />
			<SelectionStates />
			<section className="section reading">
				<h2>Native mechanics. Deliberate grouping.</h2>
				<ul className="selection-rules">
					<li>
						Checkboxes toggle with Space. Radios keep one group stop and native
						arrow-key selection. Switches here retain native checkbox Space
						behavior with switch semantics.
					</li>
					<li>
						Use fieldset/legend for related choices. Associate hints and errors;
						“choose at least one” is a group rule, not a required attribute on
						every checkbox.
					</li>
					<li>
						Mixed is derived from children. It describes partial selection, not
						a third value sent by a form. Select all excludes unavailable
						options.
					</li>
					<li>
						Don't treat disabled as authorization. Read-only information should
						remain readable as a summary rather than an unsupported read-only
						input.
					</li>
					<li>
						Native multiple-select menus need platform-specific gestures. For a
						modest visible multi-choice set, checkboxes are usually easier to
						discover. Searchable and custom listboxes are not implemented here.
					</li>
					<li>
						Labels provide generous clickable rows while indicators stay
						compact. Focus, text, checkmarks, and switch position survive color
						changes. Forced colors restore the native switch indicator.
					</li>
				</ul>
				<div className="selection-actions">
					<Link className="control-link" to="/patterns/forms">
						Complete form behavior →
					</Link>
					<Link className="control-link" to="/tokens/accessibility">
						Accessibility foundation →
					</Link>
				</div>
			</section>
		</>
	);
}
