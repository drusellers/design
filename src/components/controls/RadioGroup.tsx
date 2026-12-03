import { ChoiceInput } from "./ChoiceInput";

export interface RadioOption {
	value: string;
	label: string;
	hint?: string;
	disabled?: boolean;
}

export function RadioGroup({
	id,
	legend,
	name,
	value,
	options,
	onChange,
	hint,
	error,
	disabled,
	required = false,
}: {
	id: string;
	legend: string;
	name: string;
	value: string;
	options: RadioOption[];
	onChange: (value: string) => void;
	hint?: string;
	error?: string;
	disabled?: boolean;
	required?: boolean;
}) {
	const descriptions: string[] = [];
	if (hint) descriptions.push(`${id}-hint`);
	if (error) descriptions.push(`${id}-error`);
	let describedBy: string | undefined;
	if (descriptions.length) describedBy = descriptions.join(" ");
	return (
		<fieldset
			className="choice-group"
			aria-describedby={describedBy}
			aria-invalid={Boolean(error)}
			id={id}
		>
			<legend>{legend}</legend>
			{hint && (
				<p className="control-hint" id={`${id}-hint`}>
					{hint}
				</p>
			)}
			<div className="choice-options">
				{options.map((option) => (
					<ChoiceInput
						kind="radio"
						id={`${id}-${option.value}`}
						key={option.value}
						name={name}
						value={option.value}
						label={option.label}
						hint={option.hint}
						checked={value === option.value}
						disabled={disabled || option.disabled}
						required={required}
						describedBy={describedBy}
						invalid={Boolean(error)}
						onChange={() => onChange(option.value)}
					/>
				))}
			</div>
			{error && (
				<p className="control-error" id={`${id}-error`}>
					Error: {error}
				</p>
			)}
		</fieldset>
	);
}
