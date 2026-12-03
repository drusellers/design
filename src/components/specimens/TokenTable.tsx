import { useEffect, useRef, useState } from "react";
import { formatDeclaration } from "../../tokens/formatDeclaration";
import type { TokenDeclaration } from "../../tokens/types";
import { CopyButton } from "../CopyButton";
import { Select } from "../controls/Select";
import { useWorkbench } from "../Workbench";

function ComputedValue({ name }: { name: string }) {
	const ref = useRef<HTMLElement>(null);
	const [value, setValue] = useState("");
	const { theme, density } = useWorkbench();
	// biome-ignore lint/correctness/useExhaustiveDependencies: Context changes CSS without changing the token name.
	useEffect(() => {
		if (ref.current) {
			setValue(getComputedStyle(ref.current).getPropertyValue(name).trim());
		}
	}, [name, theme, density]);
	return (
		<code ref={ref} className="computed-value">
			{value || "Resolved in browser"}
		</code>
	);
}

export function TokenTable({ tokens }: { tokens: TokenDeclaration[] }) {
	const { hydrated } = useWorkbench();
	const [query, setQuery] = useState("");
	const [group, setGroup] = useState("");
	const groups = [...new Set(tokens.map((token) => token.group))].sort();
	const normalizedQuery = query.toLowerCase().trim();
	const filtered = tokens.filter((token) => {
		if (group && group !== token.group) return false;
		return [
			token.name,
			token.description,
			token.group,
			token.value,
			token.selector,
		]
			.join(" ")
			.toLowerCase()
			.includes(normalizedQuery);
	});

	return (
		<section className="section">
			<div className="catalog-filters">
				<label className="search-field">
					Find a token
					<input
						type="search"
						disabled={!hydrated}
						placeholder="Name, role, value, or selector…"
						value={query}
						onChange={(event) => setQuery(event.target.value)}
					/>
				</label>
				<label htmlFor="token-group">
					Group
					<Select
						id="token-group"
						value={group}
						disabled={!hydrated}
						onChange={(event) => setGroup(event.target.value)}
					>
						<option value="">All groups</option>
						{groups.map((item) => (
							<option key={item}>{item}</option>
						))}
					</Select>
				</label>
			</div>
			<p className="muted" role="status">
				{filtered.length} declarations ·{" "}
				{new Set(filtered.map((token) => token.name)).size} unique tokens
			</p>
			{filtered.length === 0 && (
				<p className="empty-state">
					No tokens match. Try another name or clear the group filter.
				</p>
			)}
			<div className="token-list">
				{filtered.map((token) => (
					<article className="token-row" key={token.id}>
						<div className="token-identity">
							<span className="eyebrow">{token.group}</span>
							<h2>
								<code>{token.name}</code>
							</h2>
							{token.description && (
								<p className="muted">{token.description}</p>
							)}
							<div className="copy-actions">
								<CopyButton
									label={`Copy reference to ${token.name}`}
									text="Reference"
									value={`var(${token.name})`}
								/>
								<CopyButton
									label={`Copy declaration of ${token.name}`}
									text="Declaration"
									value={formatDeclaration(token)}
								/>
							</div>
						</div>
						<div className="token-values">
							<span className="eyebrow">Authored</span>
							<code>
								{token.value}
								{token.important && " !important"}
							</code>
							<span className="eyebrow">Active workbench value</span>
							<ComputedValue name={token.name} />
						</div>
						<details className="token-details">
							<summary>Scope & source</summary>
							<p>
								<code>{token.selector}</code>
							</p>
							<p>
								<code>{token.atRules.join(" → ")}</code>
							</p>
							<p className="source-location">
								<code>
									{token.source.file}:{token.source.line}:{token.source.column}
								</code>
							</p>
							{token.references.length > 0 && (
								<p className="muted">
									References:{" "}
									{token.references
										.map((reference) => reference.name)
										.join(", ")}
								</p>
							)}
						</details>
					</article>
				))}
			</div>
		</section>
	);
}
