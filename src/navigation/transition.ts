import { z } from "zod";

export const projectLabelSchema = z
	.string()
	.trim()
	.min(1, "Enter a project label.")
	.max(80, "Use 80 characters or fewer.");

export function continuationStage(
	draft: string,
	saved: string,
): "review" | "decision" {
	if (draft !== saved) return "decision";
	return "review";
}
