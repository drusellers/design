import { describe, expect, it } from "vitest";
import { isComponentLab } from "./WorkbenchNavigation";

describe("workbench spaces", () => {
	it("recognizes component and composed-pattern destinations, including nested routes", () => {
		for (const path of [
			"/controls",
			"/selects",
			"/collapsibles",
			"/info-panels",
			"/action-bars",
			"/selection",
			"/context-menus",
			"/pagination",
			"/navigation",
			"/navigation/activity",
			"/navigation/settings",
			"/patterns/forms",
			"/patterns/tables",
			"/patterns/tables/atlas",
			"/patterns/feedback",
		]) {
			expect(isComponentLab(path), path).toBe(true);
		}
	});
	it("keeps foundations, guidance, and shared reference in philosophy", () => {
		for (const path of [
			"/",
			"/tokens",
			"/tokens/typography/faces",
			"/tokens/navigation",
			"/patterns/card-overuse",
			"/navigation-other",
		]) {
			expect(isComponentLab(path), path).toBe(false);
		}
	});
});
