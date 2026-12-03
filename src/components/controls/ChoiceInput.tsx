import { type ChangeEventHandler, useEffect, useRef } from "react";

export interface ChoiceProps {
	id: string;
	label: string;
	checked: boolean;
	onChange: ChangeEventHandler<HTMLInputElement>;
	hint?: string;
	disabled?: boolean;
	name?: string;
	value?: string;
	describedBy?: string;
	invalid?: boolean;
}

/** Shared native input/label mechanics; public controls constrain their own states. */
export function ChoiceInput({
	id,
	label,
	hint,
	kind,
	indeterminate = false,
	describedBy,
	invalid,
	...props
}: ChoiceProps & {
	kind: "checkbox" | "radio" | "switch";
	indeterminate?: boolean;
	required?: boolean;
}) {
	const ref = useRef<HTMLInputElement>(null);
	useEffect(() => {
		if (ref.current && kind === "checkbox")
			ref.current.indeterminate = indeterminate;
	}, [kind, indeterminate]);
	let type: "checkbox" | "radio" = "checkbox";
	let role: "switch" | undefined;
	let indicator = "choice-indicator";
	if (kind === "radio") type = "radio";
	if (kind === "switch") {
		role = "switch";
		indicator += " choice-switch";
	}
	const descriptions: string[] = [];
	if (hint) descriptions.push(`${id}-hint`);
	if (describedBy) descriptions.push(describedBy);
	let description: string | undefined;
	if (descriptions.length) description = descriptions.join(" ");
	let state = "Off";
	if (props.checked) state = "On";
	return (
		<label
			className="choice-row"
			htmlFor={id}
			data-disabled={Boolean(props.disabled)}
		>
			<input
				{...props}
				id={id}
				ref={ref}
				type={type}
				role={role}
				className={indicator}
				aria-labelledby={`${id}-label`}
				aria-describedby={description}
				aria-invalid={invalid || undefined}
			/>
			<span className="choice-copy">
				<span className="choice-label" id={`${id}-label`}>
					{label}
				</span>
				{hint && (
					<span className="control-hint" id={`${id}-hint`}>
						{hint}
					</span>
				)}
			</span>
			{kind === "switch" && (
				<span className="choice-state" aria-hidden="true">
					{state}
				</span>
			)}
		</label>
	);
}
