import tokens from "virtual:token-catalog";
import { createFileRoute } from "@tanstack/react-router";
import { PageHeading } from "../components/PageHeading";
import { TokenTable } from "../components/specimens/TokenTable";

export const Route = createFileRoute("/tokens/")({ component: TokenCatalog });

function TokenCatalog() {
	return (
		<>
			<PageHeading number="01" title="A vocabulary, not a bag of values.">
				Every declaration below comes from our actual token CSS. Defaults and
				contextual overrides remain visible, rather than being flattened into a
				dictionary.
			</PageHeading>
			<aside className="note">
				<strong>Authored ≠ computed.</strong> The authored column preserves each
				declaration. The active value is read from the browser under the
				workbench theme and density—even when that row describes an inactive
				override.
			</aside>
			<TokenTable tokens={tokens} />
		</>
	);
}
