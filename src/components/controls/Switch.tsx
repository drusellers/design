import { ChoiceInput, type ChoiceProps } from "./ChoiceInput";

/** A binary on/off state using native checkbox behavior, not a pressed action button. */
export function Switch(props: ChoiceProps) {
	return <ChoiceInput {...props} kind="switch" />;
}
