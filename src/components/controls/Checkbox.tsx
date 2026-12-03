import { ChoiceInput, type ChoiceProps } from "./ChoiceInput";

export interface CheckboxProps extends ChoiceProps {
	indeterminate?: boolean;
	required?: boolean;
}

export function Checkbox(props: CheckboxProps) {
	return <ChoiceInput {...props} kind="checkbox" />;
}
