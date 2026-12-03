import type { ChangeEventHandler } from "react";

interface TextInputProps {
	id: string;
	label: string;
	value: string;
	onChange?: ChangeEventHandler<HTMLInputElement>;
	type?: "text" | "email" | "search";
	maxLength?: number;
	autoComplete?: string;
	announceError?: boolean;
	hint?: string;
	error?: string;
	disabled?: boolean;
	readOnly?: boolean;
	required?: boolean;
	name?: string;
}

export function TextInput({
	id,
	label,
	hint = "",
	error = "",
	type = "text",
	announceError = true,
	...props
}: TextInputProps) {
	const descriptionIds: string[] = [];
	if (hint) descriptionIds.push(`${id}-hint`);
	if (error) descriptionIds.push(`${id}-error`);
	let errorRole: "alert" | undefined;
	if (announceError) errorRole = "alert";
	let describedBy: string | undefined;
	if (descriptionIds.length) describedBy = descriptionIds.join(" ");
	return (
		<div className="control-field">
			<label htmlFor={id}>{label}</label>
			<input
				{...props}
				id={id}
				type={type}
				className="control-input"
				aria-invalid={Boolean(error)}
				aria-describedby={describedBy}
			/>
			{hint && (
				<p className="control-hint" id={`${id}-hint`}>
					{hint}
				</p>
			)}
			{error && (
				<p className="control-error" id={`${id}-error`} role={errorRole}>
					Error: {error}
				</p>
			)}
		</div>
	);
}
