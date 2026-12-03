import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ContextMenu } from "../components/controls/ContextMenu";
import { PageHeading } from "../components/PageHeading";
import { useWorkbench } from "../components/Workbench";
import stylesheet from "../styles/context-menus.css?url";

export const Route = createFileRoute("/context-menus")({
	head: () => ({
		meta: [{ title: "Context menus — Design" }],
		links: [{ rel: "stylesheet", href: stylesheet }],
	}),
	component: ContextMenus,
});

function ContextMenus() {
	const { hydrated } = useWorkbench();
	const [pinned, setPinned] = useState(false);
	const [following, setFollowing] = useState(false);
	const [result, setResult] = useState("");
	return (
		<>
			<PageHeading
				number="04"
				category="Components"
				title="Actions belong to a thing."
			>
				A context menu contains actions for the object where it appears—not
				global commands. Right-clicking a file and opening the “…” at the end of
				a project navigation bar can reveal the same kind of contextual actions.
			</PageHeading>
			<section className="section reading">
				<h2>One idea. Two entry points.</h2>
				<p>
					A right-click menu opens at the pointer, like a desktop file menu. An
					overflow menu opens beside a visible button. The trigger differs; the
					important question stays the same: “What will this action affect?”
				</p>
				<p>
					Keep frequent primary actions visible. Use a short menu for secondary
					commands, group related actions, and name the target in the button’s
					accessible label. A dropdown’s shape alone does not make it a context
					menu: a select chooses a value; a navigation dropdown takes you
					somewhere.
				</p>
			</section>
			<section className="section" aria-labelledby="object-menu-heading">
				<h2 id="object-menu-heading">On an item: the project brief.</h2>
				<p className="reading">
					Right-click anywhere on this fictional file row, or use its visible
					“…” button with a mouse, keyboard, or touch. Actions affect only
					Project brief. The browser’s normal context menu is unchanged
					elsewhere.
				</p>
				<ContextMenu
					label="Actions for Project brief"
					rightClick
					disabled={!hydrated}
					actions={[
						{
							id: "pin",
							label: "Pin brief",
							disabled: pinned,
							onSelect: () => {
								setPinned(true);
								setResult("Project brief pinned.");
							},
						},
						{
							id: "unpin",
							label: "Unpin brief",
							disabled: !pinned,
							onSelect: () => {
								setPinned(false);
								setResult("Project brief unpinned.");
							},
						},
						{
							id: "duplicate",
							label: "Duplicate brief (unavailable in this demo)",
							disabled: true,
							onSelect: () => {},
						},
					]}
				>
					<div>
						<strong>Project brief</strong>
						<p className="muted">
							Document · {pinned && "Pinned"}
							{!pinned && "Not pinned"}
						</p>
					</div>
				</ContextMenu>
				<p className="note reading">
					Unavailable commands stay readable and arrow-focusable but do not run.
					Duplicate is unavailable because this local demo has no document
					store.
				</p>
			</section>
			<section className="section" aria-labelledby="overflow-menu-heading">
				<h2 id="overflow-menu-heading">
					At the end of navigation: the project itself.
				</h2>
				<p className="reading">
					These contents links move within this page. The trailing “…” is an
					action button, not another destination. Its commands affect Field
					notes, not the current section or the whole workbench.
				</p>
				<ContextMenu
					label="Actions for Field notes"
					disabled={!hydrated}
					actions={[
						{
							id: "follow",
							label: "Follow project",
							disabled: following,
							onSelect: () => {
								setFollowing(true);
								setResult("Following Field notes.");
							},
						},
						{
							id: "unfollow",
							label: "Unfollow project",
							disabled: !following,
							onSelect: () => {
								setFollowing(false);
								setResult("No longer following Field notes.");
							},
						},
					]}
				>
					<div>
						<strong>Field notes</strong>
						<p className="muted">
							{following && "Following"}
							{!following && "Not following"}
						</p>
						<nav
							aria-label="Context menu guide sections"
							className="context-example-nav"
						>
							<a className="control-link" href="#object-menu-heading">
								Item example
							</a>
							<a className="control-link" href="#menu-behavior-heading">
								Behavior
							</a>
						</nav>
					</div>
				</ContextMenu>
				<p role="status" className="context-result">
					{result}
				</p>
				<p className="note">
					Local rehearsal only. Nothing is sent or persisted.
				</p>
			</section>
			<section className="section reading">
				<h2 id="menu-behavior-heading">
					Predictable opening. Predictable exit.
				</h2>
				<ul className="context-rules">
					<li>
						Enter, Space, or Down opens from the button; Up opens at the last
						command. Shift+F10 or the Menu key also opens from the button.
					</li>
					<li>
						Up/Down wrap through commands. Home/End jump to the ends; a letter
						moves to a matching command. Enter or Space runs an available
						command.
					</li>
					<li>
						Escape dismisses and returns focus to the button. Tab closes and
						continues through the page. Clicking outside dismisses without
						stealing focus.
					</li>
					<li>
						Never make right-click or hover the only entry. Keep a visible,
						named button available for touch and keyboard users.
					</li>
					<li>
						Separate destructive actions and ask for confirmation or offer undo
						when appropriate. Do not hide an essential recovery action in a
						menu.
					</li>
				</ul>
				<p className="note">
					This single-level demo uses the browser popover top layer to avoid
					clipping, constrains the menu to the viewport, and inherits theme and
					density. Nested submenus, editable fields, selection menus, and
					long-press gestures are outside this example.
				</p>
			</section>
		</>
	);
}
