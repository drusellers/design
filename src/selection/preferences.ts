import { z } from "zod";

export type Channel = "email" | "in-app" | "webhook";
export const channelOptions: { value: Channel; label: string; hint: string }[] =
	[
		{
			value: "email",
			label: "Email",
			hint: "Send a copy to the workspace contact.",
		},
		{
			value: "in-app",
			label: "In-app inbox",
			hint: "Keep updates inside the workspace.",
		},
		{
			value: "webhook",
			label: "Webhook",
			hint: "Send updates to the connected example integration.",
		},
	];
export const deliveryOptions = [
	{
		value: "immediate",
		label: "As events happen",
		hint: "Deliver each event separately.",
	},
	{
		value: "digest",
		label: "In a digest",
		hint: "Group events into a regular summary.",
	},
];
export const frequencyOptions = [
	{ value: "daily", label: "Daily" },
	{ value: "weekly", label: "Weekly" },
];
const channels = z
	.array(z.enum(["email", "in-app", "webhook"]))
	.min(1, "Choose at least one available channel.")
	.refine(
		(value) => new Set(value).size === value.length,
		"Choose each channel only once.",
	);
export const preferenceSchema = z.discriminatedUnion(
	"delivery",
	[
		z.object({
			channels,
			delivery: z.literal("immediate"),
			frequency: z
				.unknown()
				.optional()
				.transform(() => null),
		}),
		z.object({
			channels,
			delivery: z.literal("digest"),
			frequency: z.enum(["daily", "weekly"], {
				error: "Choose a digest frequency.",
			}),
		}),
	],
	{ error: "Choose when notifications arrive." },
);
export type Preferences = z.infer<typeof preferenceSchema>;
export interface PreferenceDraft {
	channels: Channel[];
	delivery: string;
	frequency: string;
}
export interface PreferenceErrors {
	channels?: string;
	delivery?: string;
	frequency?: string;
}

export const initialPreferences = preferenceSchema.parse({
	channels: ["email"],
	delivery: "digest",
	frequency: "weekly",
});

export function preferenceDraft(value: Preferences): PreferenceDraft {
	let frequency = "weekly";
	if (value.frequency !== null) frequency = value.frequency;
	return { channels: [...value.channels], delivery: value.delivery, frequency };
}

export function aggregateSelection(
	selected: Channel[],
): "none" | "some" | "all" {
	if (!selected.length) return "none";
	if (channelOptions.every((option) => selected.includes(option.value)))
		return "all";
	return "some";
}

export function toggleChannel(
	selected: Channel[],
	channel: Channel,
	checked: boolean,
): Channel[] {
	if (!checked) return selected.filter((value) => value !== channel);
	if (selected.includes(channel)) return selected;
	return [...selected, channel];
}

export function describePreferences(value: Preferences): string {
	const names = channelOptions
		.filter((option) => value.channels.includes(option.value))
		.map((option) => option.label)
		.join(", ");
	if (value.delivery === "immediate") return `${names} · As events happen`;
	const frequency = frequencyOptions.find(
		(option) => option.value === value.frequency,
	)?.label;
	return `${names} · Digest · ${frequency}`;
}
