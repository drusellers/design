/// <reference types="vite/client" />
declare module "virtual:token-catalog" {
	const tokens: import("./tokens/types").TokenDeclaration[];
	export default tokens;
}
