import { createFileRoute } from "@tanstack/react-router";
import { InfoPanel, type PanelIntent } from "../components/controls/InfoPanel";
import { PageHeading } from "../components/PageHeading";
import stylesheet from "../styles/info-panels.css?url";
export const Route = createFileRoute("/info-panels")({
	head: () => ({
		meta: [{ title: "Info panels — Design" }],
		links: [{ rel: "stylesheet", href: stylesheet }],
	}),
	component: InfoPanels,
});
function InfoPanels() {
	return (
		<>
			<PageHeading number="01" category="Components" title="Info panels">
				Five intent variants. Theme and density follow the workbench settings.
				Static content; no automatic announcements.
			</PageHeading>
			<section className="section" aria-labelledby="info-panels-heading">
				<h2 id="info-panels-heading">Info panels</h2>

				<div className="info-panel-list">
					{(
						[
							{
								intent: "info",
								title: "Information: review scheduled",
								text: "The next review is on Monday. No action is required.",
							},
							{
								intent: "success",
								title: "Success: changes saved",
								text: "The team can see your latest update.",
							},
							{
								intent: "warning",
								title: "Warning: sharing paused",
								text: "You can still save locally while sharing is unavailable.",
							},
							{
								intent: "danger",
								title: "Error: save failed",
								text: "Your edits are still here. Try saving again.",
							},
							{
								intent: "neutral",
								title: "Status: draft",
								text: "This review has not been submitted yet.",
							},
						] satisfies { intent: PanelIntent; title: string; text: string }[]
					).map((panel) => (
						<InfoPanel
							key={panel.intent}
							intent={panel.intent}
							title={panel.title}
						>
							{panel.text}
						</InfoPanel>
					))}
				</div>
			</section>
		</>
	);
}
