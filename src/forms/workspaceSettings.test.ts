import { describe, expect, it } from "vitest";
import {
	initialSettings,
	settingsEqual,
	validateSettings,
} from "./workspaceSettings";

describe("workspace settings", () => {
	it("validates and trims settings without mutating the draft", () => {
		const draft = {
			...initialSettings,
			workspaceName: "  My workspace  ",
			contactEmail: "  person@example.com ",
		};
		const result = validateSettings(draft);
		expect(result).toMatchObject({
			kind: "valid",
			values: {
				workspaceName: "My workspace",
				contactEmail: "person@example.com",
			},
		});
		expect(draft.workspaceName).toBe("  My workspace  ");
	});
	it("collects required-field errors in field order", () => {
		expect(
			validateSettings({
				...initialSettings,
				workspaceName: " ",
				contactName: "",
				contactEmail: "",
			}),
		).toMatchObject({
			kind: "invalid",
			errors: {
				workspaceName: "Enter a workspace name.",
				contactName: "Enter a contact name.",
				contactEmail: "Enter a contact email.",
			},
		});
	});
	it("accepts an empty optional reference and short legitimate names", () => {
		expect(
			validateSettings({
				...initialSettings,
				referenceCode: "",
				contactName: "J",
			}).kind,
		).toBe("valid");
	});
	it("rejects an invalid email and malformed reference", () => {
		expect(
			validateSettings({
				...initialSettings,
				referenceCode: "lower case",
				contactEmail: "broken",
			}),
		).toMatchObject({
			kind: "invalid",
			errors: {
				referenceCode: "Use uppercase letters, numbers, and hyphens only.",
				contactEmail: "Enter a valid email address.",
			},
		});
	});
	it("enforces field length limits", () => {
		expect(
			validateSettings({
				...initialSettings,
				workspaceName: "x".repeat(61),
				referenceCode: "X".repeat(21),
				contactName: "x".repeat(81),
			}),
		).toMatchObject({
			kind: "invalid",
			errors: {
				workspaceName: "Use 60 characters or fewer.",
				referenceCode: "Use 20 characters or fewer.",
				contactName: "Use 80 characters or fewer.",
			},
		});
	});
	it("compares all fields against the last saved baseline", () => {
		expect(settingsEqual(initialSettings, { ...initialSettings })).toBe(true);
		for (const field of [
			"workspaceName",
			"referenceCode",
			"contactName",
			"contactEmail",
		]) {
			expect(
				settingsEqual(initialSettings, {
					...initialSettings,
					[field]: "changed",
				}),
			).toBe(false);
		}
	});
});
