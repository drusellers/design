import { Checkbox } from "../controls/Checkbox";
import { ChoiceInput } from "../controls/ChoiceInput";
import { Switch } from "../controls/Switch";

const states = [
	{
		id: "off",
		label: "Unchecked / Off",
		checked: false,
		disabled: false,
		mixed: false,
	},
	{
		id: "on",
		label: "Checked / On",
		checked: true,
		disabled: false,
		mixed: false,
	},
	{
		id: "mixed",
		label: "Mixed / some selected",
		checked: false,
		disabled: false,
		mixed: true,
	},
	{
		id: "disabled-off",
		label: "Disabled / Off",
		checked: false,
		disabled: true,
		mixed: false,
	},
	{
		id: "disabled-on",
		label: "Disabled / On",
		checked: true,
		disabled: true,
		mixed: false,
	},
];
const noop = () => {};

export function SelectionStates() {
	return (
		<section className="section" aria-labelledby="selection-states-heading">
			<h2 id="selection-states-heading">State isn't just a color.</h2>
			<p className="muted reading">
				These are inert visual specimens, not extra choices in the live
				examples. Only checkboxes have an aggregate mixed state. Switches stay
				binary; radios express one selected member of a group.
			</p>
			<section
				className="selection-table-scroll"
				aria-label="Scrollable selection states"
				// biome-ignore lint/a11y/noNoninteractiveTabindex: Keep the wide comparison keyboard-scrollable.
				tabIndex={0}
			>
				<table className="selection-state-table">
					<caption className="sr-only">Frozen selection control states</caption>
					<thead>
						<tr>
							<th scope="col">State</th>
							<th scope="col">Checkbox</th>
							<th scope="col">Radio</th>
							<th scope="col">Switch</th>
						</tr>
					</thead>
					<tbody>
						{states.map((state) => (
							<tr key={state.id}>
								<th scope="row">{state.label}</th>
								<td>
									<div inert aria-hidden="true">
										<Checkbox
											id={`spec-checkbox-${state.id}`}
											label="Channel"
											checked={state.checked}
											indeterminate={state.mixed}
											disabled={state.disabled}
											onChange={noop}
										/>
									</div>
								</td>
								<td>
									{state.mixed && <span>Not applicable</span>}
									{!state.mixed && (
										<div inert aria-hidden="true">
											<ChoiceInput
												kind="radio"
												id={`spec-radio-${state.id}`}
												name={`spec-radio-${state.id}`}
												value="example"
												label="Timing"
												checked={state.checked}
												disabled={state.disabled}
												onChange={noop}
											/>
										</div>
									)}
								</td>
								<td>
									{state.mixed && <span>Not applicable</span>}
									{!state.mixed && (
										<div inert aria-hidden="true">
											<Switch
												id={`spec-switch-${state.id}`}
												label="Preview"
												checked={state.checked}
												disabled={state.disabled}
												onChange={noop}
											/>
										</div>
									)}
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</section>
			<p className="muted reading">
				Disabled choices leave keyboard interaction and form submission. Explain
				why in visible text. Checkbox, radio, and switch inputs have no
				supported read-only state: use a plain summary when there is nothing to
				edit.
			</p>
		</section>
	);
}
