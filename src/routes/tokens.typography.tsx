import { createFileRoute, Link, Outlet } from "@tanstack/react-router";
import { PageTabs } from "../components/navigation/PageTabs";
export const Route = createFileRoute("/tokens/typography")({
	component: TypographyLayout,
});
function TypographyLayout() {
	return (
		<>
			<PageTabs
				className="typography-nav"
				label="Typography"
				items={[
					{
						id: "system",
						link: (
							<Link to="/tokens/typography" activeOptions={{ exact: true }}>
								Type system
							</Link>
						),
					},
					{
						id: "faces",
						link: <Link to="/tokens/typography/faces">Font faces</Link>,
					},
				]}
			/>
			<Outlet />
		</>
	);
}
