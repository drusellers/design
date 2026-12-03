import { z } from "zod";

export const WorkspaceSettingsSchema = z.object({
	workspaceName: z
		.string()
		.trim()
		.min(1, "Enter a workspace name.")
		.max(60, "Use 60 characters or fewer."),
	referenceCode: z
		.string()
		.trim()
		.max(20, "Use 20 characters or fewer.")
		.regex(/^[A-Z0-9-]*$/, "Use uppercase letters, numbers, and hyphens only."),
	contactName: z
		.string()
		.trim()
		.min(1, "Enter a contact name.")
		.max(80, "Use 80 characters or fewer."),
	contactEmail: z
		.string()
		.trim()
		.min(1, "Enter a contact email.")
		.max(254, "Use 254 characters or fewer.")
		.pipe(z.email("Enter a valid email address.")),
});
export type WorkspaceSettings = z.infer<typeof WorkspaceSettingsSchema>;
export type SettingsField = keyof WorkspaceSettings;
export type SettingsErrors = Partial<Record<SettingsField, string>>;

export const initialSettings: WorkspaceSettings = {
	workspaceName: "Design workbench",
	referenceCode: "DESIGN-01",
	contactName: "Dru",
	contactEmail: "hello@example.com",
};
export const settingsFields: {
	name: SettingsField;
	label: string;
	id: string;
}[] = [
	{
		name: "workspaceName",
		label: "Workspace name",
		id: "settings-workspace-name",
	},
	{
		name: "referenceCode",
		label: "Reference code",
		id: "settings-reference-code",
	},
	{ name: "contactName", label: "Contact name", id: "settings-contact-name" },
	{
		name: "contactEmail",
		label: "Contact email",
		id: "settings-contact-email",
	},
];

function isSettingsField(value: unknown): value is SettingsField {
	return (
		value === "workspaceName" ||
		value === "referenceCode" ||
		value === "contactName" ||
		value === "contactEmail"
	);
}
export function validateSettings(
	input: WorkspaceSettings,
):
	| { kind: "valid"; values: WorkspaceSettings }
	| { kind: "invalid"; errors: SettingsErrors } {
	const parsed = WorkspaceSettingsSchema.safeParse(input);
	if (parsed.success) return { kind: "valid", values: parsed.data };
	const errors: SettingsErrors = {};
	for (const issue of parsed.error.issues) {
		const field = issue.path[0];
		if (isSettingsField(field) && !errors[field]) errors[field] = issue.message;
	}
	return { kind: "invalid", errors };
}
export function settingsEqual(
	first: WorkspaceSettings,
	second: WorkspaceSettings,
): boolean {
	return settingsFields.every(
		(field) => first[field.name] === second[field.name],
	);
}
