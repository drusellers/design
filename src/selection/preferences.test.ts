import { describe, expect, it } from "vitest";
import {
	aggregateSelection,
	initialPreferences,
	preferenceDraft,
	preferenceSchema,
	toggleChannel,
} from "./preferences";

describe("selection preferences", () => {
	it("normalizes an inactive frequency instead of validating an irrelevant field", () => {
		expect(
			preferenceSchema.parse({
				channels: ["email"],
				delivery: "immediate",
				frequency: "irrelevant",
			}).frequency,
		).toBeNull();
		expect(
			preferenceDraft(
				preferenceSchema.parse({ channels: ["email"], delivery: "immediate" }),
			).frequency,
		).toBe("weekly");
	});
	it("requires a valid frequency only for digest delivery", () => {
		expect(
			preferenceSchema.safeParse({
				channels: ["email"],
				delivery: "digest",
				frequency: "daily",
			}).success,
		).toBe(true);
		expect(
			preferenceSchema.safeParse({
				channels: ["email"],
				delivery: "digest",
				frequency: "monthly",
			}).success,
		).toBe(false);
		expect(
			preferenceSchema.safeParse({ channels: ["email"], delivery: "" }).success,
		).toBe(false);
	});
	it("requires distinct supported channels and keeps the preloaded baseline valid", () => {
		for (const channels of [[], ["email", "email"], ["sms"]])
			expect(
				preferenceSchema.safeParse({ channels, delivery: "immediate" }).success,
			).toBe(false);
		expect(preferenceDraft(initialPreferences)).toEqual({
			channels: ["email"],
			delivery: "digest",
			frequency: "weekly",
		});
	});
	it("derives aggregate none, some, and all states without a third submitted value", () => {
		expect(aggregateSelection([])).toBe("none");
		expect(aggregateSelection(["email"])).toBe("some");
		expect(aggregateSelection(["webhook", "in-app", "email"])).toBe("all");
	});
	it("toggles membership without duplicating selections or mutating the original", () => {
		const original: ("email" | "in-app" | "webhook")[] = ["email"];
		expect(toggleChannel(original, "email", true)).toEqual(["email"]);
		expect(toggleChannel(original, "in-app", true)).toEqual([
			"email",
			"in-app",
		]);
		expect(toggleChannel(original, "email", false)).toEqual([]);
		expect(original).toEqual(["email"]);
	});
});
