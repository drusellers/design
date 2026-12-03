export interface TokenReference {
	name: string;
	hasFallback: boolean;
}

export interface TokenDeclaration {
	id: string;
	name: string;
	value: string;
	important: boolean;
	group: string;
	description: string;
	selector: string;
	atRules: string[];
	references: TokenReference[];
	source: { file: string; line: number; column: number };
}

export interface TokenIssue {
	kind: "unresolved-reference" | "duplicate-declaration";
	message: string;
	declarationId: string;
}
