import { describe, expect, it } from "vitest";
import { continuationStage, projectLabelSchema } from "./transition";

describe("continuation rehearsal", () => {
	it("continues directly only when there are no unsaved edits", () => {
		expect(continuationStage("Atlas research", "Atlas research")).toBe(
			"review",
		);
		expect(continuationStage("A new label", "Atlas research")).toBe("decision");
		expect(continuationStage("", "Atlas research")).toBe("decision");
		expect(continuationStage("Atlas research ", "Atlas research")).toBe(
			"decision",
		);
	});
	it("validates and normalizes before establishing a local saved baseline", () => {
		expect(projectLabelSchema.parse("  Atlas research  ")).toBe(
			"Atlas research",
		);
		expect(projectLabelSchema.safeParse(" ").success).toBe(false);
		expect(projectLabelSchema.safeParse("a".repeat(81)).success).toBe(false);
	});
});
