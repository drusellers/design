export function PageHeading({
	number,
	title,
	category = "Foundations",
	children,
}: {
	number: string;
	title: string;
	category?: string;
	children: React.ReactNode;
}) {
	return (
		<header className="page-heading">
			<p className="eyebrow">
				{number} / {category}
			</p>
			<h1>{title}</h1>
			<p className="lede">{children}</p>
		</header>
	);
}
