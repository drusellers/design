# Pick up here

## Where we stopped

Selection controls are complete at `/selection`: native checkbox/radio behavior, mixed Select all, disabled choices, dependent selects, local Save/Cancel baselines, linked validation, and an immediate binary switch preview.

Latest verification: **64 unit/integration + 95 browser tests = 159 passing tests**, including **112 axe scans** across the documented route/theme/state matrix. Lint, TypeScript, production build, and production hydration were checked. See `docs/accessibility-review.md` for scope, the two intentional contrast-demo exceptions, and pending human checks. This is not accessibility certification.

No implementation is currently underway and no next feature has been approved.

## Suggested next: reading & prose

Previously proposed, but deliberately skipped in favor of selection controls. Confirm this direction before starting.

Use **one realistic article**, not disconnected lorem-ipsum specimens, to connect our typography and container foundations:

- Headings, paragraphs, ordered/unordered lists, and inline links.
- Quotes, code, figures, and captions.
- Sidenotes beside prose when space permits; preserve meaningful DOM reading order and stack them on mobile.
- Reading-width text inside a wider page, across all four themes and both densities.
- Keyboard access, text enlargement/spacing, forced colors, and accessible figure/note relationships.

Avoid turning every paragraph or note into a card. Use existing semantic tokens; add CSS-owned roles only when a real need emerges.

Other possible follow-ups: motion/reduced-motion guidance, or the human accessibility pass below.

## Workbench map

- Foundations: token catalog, typography/font faces, spacing/density, surfaces, geometry, screens, containers, hierarchy, accessibility, navigation/wayfinding.
- Components: `/controls`, `/navigation` (plus routed Activity/Settings siblings), `/selection`.
- Patterns: forms, tables/project detail, feedback/status, card overuse.
- README lists routes, architecture, component contracts, and limitations.

Recent implementation entry points:

- Selection: `src/routes/selection.tsx`, `src/selection/preferences.ts`, `src/components/specimens/SelectionPreferencesDemo.tsx`, `ImmediateSwitchDemo.tsx`, `SelectionStates.tsx`.
- Shared controls: `src/components/controls/`; styles in `src/styles/controls.css` and `selection-controls.css`.
- Navigation: `src/routes/tokens.navigation.tsx`, `src/routes/navigation*.tsx`, `src/components/navigation/`, `src/components/specimens/TransitionSafetyDemo.tsx`.
- Containers: `src/routes/tokens.containers.tsx`, `src/components/specimens/ContainerComparisons.tsx`, `ContainerLiveDemo.tsx`, `src/containers/geometry.ts`.
- Accessibility: `src/routes/tokens.accessibility.tsx`, `e2e/accessibility*.ts`, `docs/accessibility-review.md`.

## Keep these decisions

- **CSS is the token source of truth.** Definitions live in `src/styles/tokens/`; PostCSS extraction drives the catalog. Do not duplicate token values in TypeScript. Keep `src/tokens/tokenFiles.ts` aligned with CSS imports if adding token files.
- Read `AGENTS.md`. Strict TypeScript; no `any`, assertions, or ternaries. Use Biome. Never manually edit `src/routeTree.gen.ts`.
- Final personal palette and font faces remain undecided. Neutral Light/Dark and Solarized Light/Dark are explorations; system fonts remain the workbench default.
- Containers use three restrained blue-gray depths with direct labels and stronger boundaries. The first near-white version was indistinguishable; the blue/amber/teal version was too colorful. Keep the distinction without bringing back the rainbow.
- Prefer compact comparison tables first, large realistic live examples, and explanations below. Preserve content while comparing treatments.
- Breadcrumbs mean ancestry, not click history. Page/sub-nav tabs are native links; in-page tabs use manual keyboard activation and retain panel state.
- Selection and saved state are separate. Switches here apply immediately; form choices are staged. Mixed is a native checkbox DOM property derived from children, not a third submitted answer.
- All records and saves are local demonstrations: no backend, durable persistence, or real notifications. The safety rehearsal guards only its own Continue action—not browser Back, reload, sidebar links, or closing the page. Do not imply global protection.
- Real pathname changes focus main after resolution; query-only changes preserve task focus. Narrow-screen toasts stay in document flow to avoid covering keyboard targets.

## Still needs a human accessibility pass

VoiceOver/Safari, another screen-reader/browser pairing, actual 200%/400% browser zoom, real OS high-contrast/reduced-motion settings, and disabled-user task testing. Automated checks and media emulation do not establish those results. The detailed checklist is in `docs/accessibility-review.md`.

## Run and verify

```sh
npm run dev          # http://localhost:3000
npm run check        # Biome + TypeScript + unit tests
npm run test:e2e     # full browser suite; dedicated port 3100
npm run test:a11y    # focused accessibility checks
npm run build
npx playwright show-report
```

Playwright runs serially. Its token live-update test temporarily edits CSS and restores it; don't build or independently edit those tokens while that test is running. Screenshots under `/tmp/design-*.png` are disposable, not durable project documentation.
