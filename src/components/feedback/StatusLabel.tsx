export function StatusLabel({
	label,
	symbol,
}: {
	label: string;
	symbol: string;
}) {
	return (
		<span className="feedback-status-label">
			<span aria-hidden="true">{symbol}</span>
			<span>{label}</span>
		</span>
	);
}
