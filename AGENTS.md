# Design workbench

TanStack Start + React + Tailwind v4. CSS is the token source of truth.

- Read README.md for architecture and commands.
- Token definitions belong in src/styles/tokens/. Keep src/tokens/tokenFiles.ts aligned with src/styles/index.css imports.
- Never maintain a second token-value registry in TypeScript or hand-edit src/routeTree.gen.ts.
- Extraction runs at build/dev time in tooling/tokenCatalogPlugin.ts. Keep PostCSS and node:fs out of the client graph.
- Preserve declaration context; do not flatten overrides or attempt to implement the CSS cascade in the parser.
- Components consume semantic/contextual tokens. Primitive mappings stay in token files.
- Use typography roles rather than font names. Final font families and personal palette remain undecided. The font-face reference page may preview dedicated reference-family tokens; its fonts must not remap workbench roles and should load only on that route.
- Comfortable and compact contexts must work when nested.
- Use strict TypeScript; avoid any, assertions, and ternaries.
- Use Biome: npm run format. Validate with npm run check and npm run build.
- Browser tests: npm run test:e2e. The live-update test temporarily edits a CSS token and restores it.
- Do not copy source-site content or branding wholesale. The original repositories are references, not dependencies.
