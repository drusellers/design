# Design

A personal design workbench built with TanStack Start, React, Tailwind v4, and CSS custom properties. System fonts and neutral colors are temporary scaffolding.

**Returning to this project?** Start with [the next-session note](docs/next-session.md).

## Run

Use Node 22.12+ (Node 24 recommended).

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

- `/` — design-system overview
- `/tokens` — searchable declaration catalog with source locations, aliases, copying, and active browser values
- `/tokens/typography` — six roles, size / leading / tracking, weights, and reading specimens
- `/tokens/typography/faces` — ten live font specimens, grouped by style, with brief explanations and editable comparison text
- `/tokens/spacing` — scale, roles, and independently scoped density comparisons
- `/tokens/colors` — semantic information, success, warning, danger, and neutral colors; Bootstrap/Tailwind context and all-theme comparisons
- `/tokens/surfaces` — independent light/dark compositions, perception versus transparency, and browser-measured contrast pairings
- `/tokens/geometry` — borders, radius, and elevation; matched light/dark compositions, scoped treatment controls, and nested corners
- `/tokens/screens` — mobile, 4K, 5K, scaling/zoom estimates, live viewport measurements, and content-driven layout guidance
- `/tokens/containers` — Reading / Page / Screen roles, common-ruler window graphics, split-window comparisons, and real nested CSS layout
- `/tokens/accessibility` — practical accessibility foundations, keyboard/announcement example, system preferences, and review limits
- `/tokens/navigation` — where to go, current location, optional return context, and safe progression
- `/tokens/hierarchy` — plain-language information hierarchy, shared-content comparisons, and removable visual cues
- `/patterns/card-overuse` — a card-overuse anti-pattern, quieter grouping alternatives, and purposeful card examples
- `/patterns/feedback` — feedback placement, message meaning, live banners/toasts, persistent status, and empty-state recovery
- `/controls` — button, text link, link button, and text input; frozen state matrix, theme-aware side-by-side light/dark examples, with separate sidebar pages for selects, collapsibles, and info panels
- `/selects` — native workspace picker with rich options and platform fallback
- `/collapsibles` — independent closed/open disclosures with editable content
- `/info-panels` — five theme-aware static intent panels
- `/tokens/controls` — control semantics, state responsibilities, and token guidance in Philosophy
- `/action-bars` — reusable button groups, save/cancel, object actions, and narrow-screen wrapping
- `/context-menus` — item right-click and navigation overflow menus, contextual actions, and keyboard/focus behavior
- `/pagination` — URL-backed archive pages, result ranges, current-page and boundary states
- `/selection` — checkbox groups, mixed aggregate state, radio groups, immediate switches, and dependent native selects
- `/navigation` — breadcrumbs, routed sub-nav links, manual-activation panel tabs, contents links, and named returns
- `/navigation/activity`, `/navigation/settings` — real sibling destinations with URL, title, breadcrumb, and current-section markers
- `/patterns/forms` — complete settings form with grouping, schema validation, error recovery, save/cancel, and simulated save failures
- `/patterns/tables` — searchable, sortable Projects table with URL-backed filters, visible totals, and simulated data states
- `/patterns/tables/$projectId` — a fictional project detail page that preserves table context on return

### Workbench spaces

The header switches between **Philosophy** (foundations, structure/usability, and card-overuse guidance) and **Component lab** (components and composed patterns). Each space has its own sidebar. The current route selects the space, including direct links and browser Back/Forward; existing URLs are unchanged. The lab opens at Buttons & fields (`/controls`). Selects (`/selects`), collapsibles (`/collapsibles`), and info panels (`/info-panels`) have their own sidebar destinations. Longer control guidance lives in Philosophy at `/tokens/controls`; the lab keeps specimens and brief operational instructions. The token catalog is shared reference and opens in Philosophy. Links between lessons and specimens automatically select the appropriate space.

Theme and density remain shared during client-side navigation. Switching spaces is navigation, not draft preservation: leaving a specimen can discard its local edits. No components or tokens have been duplicated or extracted into a separate package.

Theme and density controls apply to the workbench. Upper-right icon toggle buttons control Dark mode and Compact density. The Theme selector retains System and alternate palette choices; density uses only the icon toggle. Pressed means on; the icons depict the current state. The theme shortcut follows the resolved System mode, preserves the Solarized pair, and switches dtools to neutral light (dtools has no light variant). Choosing the shortcut saves an explicit theme preference; the Theme selector restores System or another palette. Theme preference persists across visits in this browser; density still resets on a full reload. The Buttons & fields lab includes independent interactive and disabled examples of the same reusable icon controls.

### Themes

**dtools** adds a forest-green dark theme adapted from `../../drusellers/dtools/libexec/dask/style.css`: green-black surfaces, sage text, and green actions. The reference palette lives in `primitives.css`; `dtools.css` maps the full theme contract, with brighter green derivatives for accessible actions and links. Like the other explicit themes, it persists across visits and tabs.

The Theme selector defaults to **System**, following `prefers-color-scheme` and live OS changes. Explicit **Light** / **Dark** and **Solarized light** / **Solarized dark** choices override the system. Each choice (including System) is saved under `design.theme` in localStorage and synchronized across tabs. Invalid saved values fall back to System; blocked storage leaves the control usable for the current visit. A head bootstrap applies the resolved CSS context before first paint without changing server-rendered content. See `/tokens/surfaces` for the theme preference contract. The selector saves each change; it has no separate temporary-override mode.

The Theme selector offers neutral **Light** / **Dark**, plus **Solarized light** / **Solarized dark**. The latter draw on [Ethan Schoonover's Solarized palette](https://ethanschoonover.com/solarized/): warm paper, blue-green dark surfaces, blue actions, and distinct informational, success, warning, and error treatments. These are optional explorations, not a final brand palette.

The 16 reference colors are authored in OKLCH in `primitives.css`; named derivatives adjust text/action contrast. `solarized.css` maps the complete semantic contract, including fields, tables, shadows, and feedback. Meaning still comes from words and symbols, not color alone. Browser tests check rendered text at 4.5:1 and focus/field boundaries at 3:1 for the tested pairs.

Explicit neutral light/dark comparison specimens intentionally keep their own themes, even inside a Solarized workbench. Switching themes preserves form edits, filters, and density. Native controls receive the matching light/dark color scheme.

## CSS is the source

```text
src/styles/tokens/*.css
  ├── styles/index.css → Vite → browser styles
  └── PostCSS → virtual:token-catalog → documentation and specimens
```

Edit these files:

- `src/styles/tokens/primitives.css` — raw families, type scale, weights, spacing, geometry, temporary neutrals
- `src/styles/tokens/semantic.css` — purpose-based mappings and default contexts
- `src/styles/tokens/contexts.css` — neutral light/dark and explicit comfortable/compact overrides
- `src/styles/tokens/solarized.css` — complete Solarized-inspired light/dark mappings
- `src/styles/tokens/dtools.css` — complete dtools forest-green dark mappings
- `src/styles/theme.css` — Tailwind's semantic utility bridge
- `src/styles/base.css` — actual workbench styles and specimen treatments
- `src/styles/controls.css` — shared native control styles, interaction states, and control specimen layout

Token ownership is explicit in `src/tokens/tokenFiles.ts`; the import-order integration test ensures the same files are styled and documented.

### Describe a token

```css
:root {
	/* @token-group Spacing / Role */

	/** Interior spacing for a panel. */
	--panel-padding: var(--space-6);
}
```

Groups continue through their sibling declarations and are inherited into nested rules. Descriptions attach only to the next declaration. Avoid duplicating values in documentation or TypeScript; prose and specimen text can live beside the rendering code.

### Extraction and validation

`tooling/tokenCatalogPlugin.ts` reads the owned CSS at dev/build time. PostCSS and its value parser extract declarations, references, comments, priority, selectors, enclosing at-rules, and source positions. Neither the parser nor filesystem code ships in the client.

The catalog preserves each declaration, including overrides. CSS changes trigger a full reload to refresh both catalog and styles.

Builds fail for duplicate token declarations in the same selector/at-rule scope and references absent from the owned token set (unless they have a fallback). Explicit cross-file duplicates in the same scope are disallowed even though CSS itself permits them.

This is **not a CSS cascade engine**. Static reference validation checks existence, not whether a reference is available in every possible scope; it does not detect cycles or evaluate conditional fallback branches. The browser owns actual resolution. The catalog's active values are computed custom-property values in the workbench context, not simulated values for each row's selector. Units such as rem remain rem.

### Styling rules

- Components consume semantic/contextual tokens; primitives are mapped inside token files.
- Typography references roles, never a particular font name. The font-face reference page is an explicit exception: specimens read dedicated CSS reference-family tokens, without remapping the site roles. Its regular Latin fonts are self-hosted through Fontsource and loaded only by that page.
- Keep defaults and explicit density contexts aligned; comfortable must reset compact when nested.
- Add semantic intent before adding a new component treatment.
- Each surface level pairs its background with primary/secondary text and a border. Local `data-surface` contexts re-establish those relationships; explicit light/dark contexts support nesting.
- Color values are scaffolding, not a settled personal palette. Surface contrast examples measure opaque rendered sRGB colors with the WCAG 2.x luminance formula. The intentionally faint sample is labeled as unsuitable and carries no essential content; the page is not a full accessibility audit.

## Borders, radius, and elevation

The geometry page compares spacing alone, borders, shadows, and a combined surface treatment using identical note content. Its local treatment selectors map `data-edge`, `data-corner`, and `data-elevation` to semantic panel tokens. Interactive settings change only specimens, not global styling.

Radius roles and shadow vocabulary are read from the CSS catalog. Nested corners subtract the actual inset and outer border width, clamped at zero. Elevation roles express visual depth, **not z-index or overlay behavior**; shadow color is mapped separately in each theme. Existing workbench corner choices are unchanged.

## Screen sizes and viewports

The screen-size reference distinguishes physical panel pixels, CSS layout space, visual viewport, display scaling, DPR, and desktop page zoom. 5K (5120×2880) and 5K2K (5120×2160) are separate examples.

`src/screens/screenSizes.ts` owns the illustrative hardware scenarios and simplified calculator. Estimates exclude browser chrome, borders, and platform compositing details; the phone area is nominal, not the usable browser viewport. The page never claims to identify the actual display or infer OS scale / desktop zoom from DPR.

The live readout runs only in the browser and observes resize, content geometry, visual viewport, and resolution changes, with cleanup on unmount. It does not continuously announce updates. Existing layout constraints are read from the CSS token catalog; schematic layouts are explicitly not device emulators or hardware breakpoints.

## Containers

`--content-reading`, `--content-page`, and `--content-screen` express three responsibilities, not device breakpoints. Existing Reading and Page ceilings are unchanged. Page is a border-box maximum including `--space-page` gutters; Reading bounds its own text box without additional padding. Screen has no local maximum and fills its parent, not necessarily the whole viewport.

Shared `.container-reading`, `.container-page`, and `.container-screen` classes live in `src/styles/containers.css`. No borders, backgrounds, or shadows are part of these roles. The workbench shell already uses the same Page ceiling, including navigation, so its inner live example has less room than the browser window.

The diagrams use existing screen estimates on one common CSS-pixel ruler. Restrained, progressively deeper blue-gray teaching fills distinguish Screen / Page / Reading in every theme; stronger outlines and direct labels reinforce the external legend. These diagram colors are not app surface or feedback mappings. Desktop full/half/third modes change width only; the phone remains full-area. A ResizeObserver measures real CSS probes for the ceilings, gutter, and rem unit; no token lengths are duplicated or parsed into a second registry. A small pure geometry helper fits the bands and accounts for both gutters. Diagram estimates exclude browser chrome and do not identify a user's monitor.

The live example uses actual nested containers and unchanged realistic content. Reading-cap and boundary toggles independently demonstrate line length versus decoration. Measurements are static readouts, not live announcements. Roles and type remain readable across all themes and densities. Inspiration comes from RANDYS' container diagrams, not its branding or token values.

## Controls

Native `Button`, labelled `TextInput`, and `Select` components live in `src/components/controls/`. Selects share field sizing, focus, hover, and disabled treatments. Single-choice dropdowns use `appearance: base-select` where supported, with theme-matched menus and plain options throughout the site. Legacy browsers retain a platform menu and an inset, non-interactive chevron. Forced-colors mode restores the platform picker and indicator. Multiple/size-based listboxes retain platform appearance without a decorative chevron. Navigation uses real anchors / TanStack links, with `control-link` or `control-button` styling—never an action button pretending to navigate.

The `/selects` lab includes a workspace picker with card-like option titles, descriptions, and membership details. Supporting browsers opt into `appearance: base-select`; other browsers receive plain-text native options with the same information. Rich markup is added after feature detection, so server-rendered options remain compatible with legacy HTML parsers. Selection is local, with native keyboard and form behavior and no nested interactive controls.

`Collapsible` wraps native `details` / `summary` with a full-width styled trigger, a stateful chevron, and arbitrary React children. The `/collapsibles` lab shows closed and initially open examples. Enter and Space toggle the focused trigger; hidden content stays mounted so local edits survive closing. Styling inherits the active theme and density, without animation. Keep essential instructions outside collapsed areas.

The state matrix uses inert specimens and `data-preview-state` attributes that share CSS rules with the real pseudo-classes. It is deliberately not interactive. Unavailable navigation is plain text without an href.

Live examples have associated hints/errors, visible keyboard focus, true disabled and read-only behavior, and a simulated 800ms local save. Nothing is sent to a server or persisted. Live controls compare the selected theme family’s light/dark pair and inherit density. dtools has no light variant, so its dark preview is paired with neutral light. Theme changes preserve each preview’s edits. No animation or essential color-only feedback is used.

## Action bars

`ActionBar` in `src/components/controls/ActionBar.tsx` groups caller-supplied buttons with a required accessible label and optional start/end alignment. It uses normal Tab order, not ARIA toolbar navigation. Shared CSS wraps controls in DOM order and inherits existing semantic spacing and control tokens. The `/action-bars` examples are local only, with no persistence.

## Forms

The settings pattern reuses the native controls and inherits workbench theme/density without remounting or losing edits. Its layout roles live in the CSS token files. `src/forms/workspaceSettings.ts` owns the Zod schema, normalization, and field metadata.

Validation runs on submit. The focused error summary links to each invalid field; hints and inline errors stay associated with their input. Editing clears the previous error for that field without validating every keystroke.

An 800ms local save either establishes a new saved baseline or preserves all edits on failure. Cancel returns to the last successful baseline, not necessarily the initial values. The simulated result selector is outside the settings form. No network request, persistent storage, autosave, or navigation guard is implemented. A real server must validate independently at its boundary.

## Data tables

The Projects pattern uses a native table, row/column headers, `aria-sort`, and a live result summary. Search, status, and sorting are validated in URL search parameters; project links carry that context to detail pages and back. All records are fictional fixtures in `src/tables/projects.ts`.

Numeric sorting operates on counts and integer USD cents, never formatted strings. Missing budgets sort last in either direction and are distinct from zero. Totals include only visible rows and exclude unset budgets. Dates render in a fixed locale and UTC to avoid timezone-dependent hydration differences.

The table inherits theme and density through CSS roles. Narrow screens keep the native table in a keyboard-scrollable region with a sticky identity column; nothing is hidden or silently converted to cards. Empty, no-results, loading, and error states are distinct. Loading is held for inspection; Retry resolves locally after 800ms while preserving filters. Feedback stays sized to the viewport rather than the wide table.

No live data source, pagination, virtualization, row selection, or bulk actions are included.

## Information hierarchy and card overuse

The foundation and anti-pattern share one fictional brief in `src/content/reviewBrief.ts` and one semantic `ReviewBrief` component. The specimens change presentation, not content, destinations, or DOM reading order. Hierarchy type/spacing roles live in the CSS token files and preserve their density contexts.

The foundation lets people remove type, spacing, or action emphasis independently. The card-overuse example can hide unnecessary borders and shadows while preserving its original padding and weak visual hierarchy—removing boxes alone is not presented as the solution.

Cards remain appropriate for independent identities, destinations, and contained tasks. Positive examples use real links with no nested interactive elements. Deliberately weak visual specimens retain readable contrast and native heading/list semantics.

## Colors and meaning

`/tokens/colors` is the Philosophy color foundation. It explains the familiar Bootstrap contextual-color convention and distinguishes Tailwind’s pigment palettes from semantic intent. Information is blue, success green, warning yellow/amber, danger red, and neutral a theme-relative gray—not disabled or inherently secondary.

`--color-{info,success,warning,danger,neutral}-{bg,fg,border}` defines fifteen paired, non-interactive roles in the default context and all five explicit themes. Existing feedback info/success/warning/error tokens alias these shared roles (`error` maps to `danger`). CSS remains the only value registry. Explicit contexts re-establish aliases so nested comparisons do not inherit resolved colors from an outer theme.

The page follows the header theme and compares all five palettes independently. Browser tests check paired text/boundary contrast, theme switching, nested theme isolation, and narrow reflow. These are not solid-button or interaction-state tokens; controls are unchanged, with hover/pressed/focus/disabled mappings left for later work. Labels and symbols carry meaning without hue.

## Feedback and status

Presentation and announcements are intentionally separate: `FeedbackMessage` consumes intent tokens but has no live role. The page mounts one initially empty polite channel and one assertive channel, updating them only after meaningful user actions. Repeated messages reinsert their text node. Persistent status labels have no automatic live role.

The inline demo associates errors with its field. Informational banners can be dismissed; unresolved warning/error conditions stay visible until explicitly resolved. A blocking banner affects only its own local task. Toasts don't autofocus or auto-expire, have no essential recovery action, and duplicate a persistent result in context. Dismissal restores the trigger's focus.

Empty, filtered, unavailable, and loading results have different explanations and actions. Retry is an 800ms local simulation with cleanup on unmount. No data is sent or persisted, and this is not a global notification queue or a claim of manual screen-reader certification.

The feedback page includes alert cards that explain information (blue), success (green), warning (amber), and danger/error (red), with background, foreground, and boundary token roles. Neutral light/dark themes use provisional OKLCH ramps; Solarized keeps its own mappings. These are semantic meanings, not a final brand palette, announcement priorities, or destructive-action styles. Words, symbols, and boundaries carry meaning without color.

## Selection controls

`/selection` compares one, many, and binary decisions independently from commit behavior. The staged notification example has checkbox channels, one native radio group, a dependent digest-frequency select, local save/cancel baselines, and linked group errors. A separate switch applies immediately to a local project preview; it doesn't change or save the staged preferences.

Shared `Checkbox`, `RadioGroup`, and `Switch` components live in `src/components/controls/`. Native checkbox/radio mechanics retain label activation, keyboard behavior, disabled semantics, and form submission. Mixed state is a DOM `indeterminate` property derived from available children—not a third submitted value. The aggregate checkbox has no name; unavailable SMS is visibly explained, disabled, and excluded from Select all and native FormData.

The switch is a native checkbox with `role="switch"`, a stable accessible label, binary checked state, a CSS track/thumb, and visible On/Off text. There is no custom keyboard handler or animation. Forced colors restore a native indicator. Checkbox/radio paint uses native appearance and semantic accent colors. Indicator and switch geometry are CSS-owned tokens; clickable label rows consume density-aware minimum sizes.

The Zod model validates supported distinct channels and delivery timing, validates frequency only for digests, and normalizes inactive frequency to null. Hidden frequency remains disabled for native submission. In-progress dependent choices survive toggling delivery; saving a non-digest baseline removes the irrelevant setting. Errors focus a linked summary; group hints/errors remain associated with each control. Plain text—not an unsupported readOnly checkbox—is the view-only treatment.

All effects, saved baselines, and announcements are local demonstrations. There is no network request, persistence, autosave, or route guard. Frozen state specimens are inert and hidden from the accessibility tree; their surrounding state labels remain readable.

## Navigation and wayfinding

The foundation separates four questions: **where can I go**, **where am I**, optional **where did I come from**, and **is it safe to continue**. Hierarchy, history, selected content, and workflow completion are not interchangeable.

Shared components live in `src/components/navigation/`:

- `Breadcrumbs`: a named navigation landmark, ancestor links, decorative separators, and an unlinked current location. Callers supply typed links with exact active matching so ancestors don't also claim `aria-current="page"`. Breadcrumbs describe hierarchy—not visit history.
- `PageTabs`: sibling destinations expressed as native links, not ARIA tabs. The Navigation examples use real routes and document titles; Typography reuses the same treatment.
- `InPageTabs`: a nonempty set of stable, uniquely identified panels, with manual activation, roving focus, wrapping arrow keys, Home/End, and Enter/Space activation. All panels stay mounted; inactive ones are hidden. The demo disables interaction until hydration. Local panel state is not URL state or a saved draft.
- Contents anchors focus named headings; adjacent-section links and return links name real destinations. Project detail breadcrumbs retain the existing table query context, including direct visits.

The local continuation rehearsal has a saved baseline, a dirty-state decision, keep/save/discard choices, validation, and explicit focus destinations. It sends and persists nothing. **It guards only its own Continue action**—not sidebar links, browser Back, reload, or closing a tab. It is not a production route blocker, autosave, permission check, or a publishing workflow. The existing complete settings pattern remains unguarded, as documented.

Navigation styling consumes existing semantic action, surface, spacing, and focus tokens; there is no parallel color or sizing registry.

## Accessibility

`/tokens/accessibility` treats readable structure, keyboard access, errors, and system preferences as foundations. Its native disclosure and local confirmation demonstrate predictable focus and intentionally quiet live regions.

The review is recorded in [docs/accessibility-review.md](docs/accessibility-review.md). `npm run test:a11y` runs axe WCAG A/AA and best-practice checks on 28 representative routes in four themes, plus invalid-form, open-feedback, local-tab, unsaved-decision, invalid-selection, and switch-on states. Browser checks exercise skip links, page-change focus, disclosure, local announcements, 320 CSS px reflow, enlarged/spaced text, preference emulation, and unobscured narrow-screen keyboard targets. The HTML report retains axe violations and incomplete checks for inspection: `npx playwright show-report`.

Only the two explicitly labeled, intentionally failing contrast patches on Surfaces are excluded from axe scans; independent tests verify their poor contrast. No rule is disabled across the workbench. Zero detected violations is not WCAG certification; real screen-reader/browser combinations, actual zoom, OS forced colors, and testing with disabled users remain human work.

Client-side pathname changes focus the persistent main landmark after resolution. Query-only changes retain the current task's focus. Long words can wrap rather than widening the page; the settings layout uses its available container width to keep annotations from squeezing an enlarged form. Toasts remain in document flow at narrow widths so they don't obscure subsequent keyboard targets.

## Checks

```sh
npm run check        # Biome, TypeScript, unit/integration tests
npm run build        # client + server bundles, including catalog validation
npx playwright install chromium
npm run test:e2e     # browser smoke tests, context switching, clipboard, mobile, live CSS edits
```

The live-update browser test temporarily edits a spacing primitive and restores the original file in a finally block. Run it against the dedicated test server, not your own active dev session. Browser tests run serially on port 3100.

`npm run preview` previews the production build locally in the Workers runtime.

## Agent and crawler access

- `/llms.txt` is the agent reading guide and page index; `/llm.txt` is an identical alias.
- Each Component lab page ends with a **Markdown for agents** link using `?format=markdown`. HTML heads and HTTP Link headers advertise the Markdown alternate. Explicit Markdown URLs work without special request headers and support bodyless HEAD requests.
- Page URLs return their actual server-rendered main content for `Accept: text/markdown`. HTML remains the browser default. `Vary: Accept` separates representations; errors retain their HTTP status. Markdown preserves headings, links, lists, code and tables, but cannot reproduce client-only measurements or interactions.
- `/sitemap.xml` lists canonical URLs at `https://design.drusellers.com`, including fictional project details. `/robots.txt` references it. No invented modification dates or filter/query variants are included.
- `/.well-known/search?q=typography` returns ranked Markdown results from page titles and summaries (not a full-text index). Queries must be 1–200 characters. HTML metadata, Markdown front matter and HTTP Link headers advertise agent resources.
- `/tokens.json` exposes the existing build-generated CSS declaration catalog, including selectors, at-rules, aliases and sources—not flattened or computed values.
- Crawler policy permits search and AI input/retrieval, while declining model training through Content Signals and explicit training-crawler blocks. These are preferences, not access-control enforcement.

`src/server.ts` wraps TanStack's renderer and serves discovery resources without rendering the UI. Markdown parsing/conversion stays server-only. `src/agents/content.ts` owns discovery summaries, not lesson bodies or token values. Keep it aligned when adding/removing routes; the route-coverage unit test catches omissions, and project detail URLs come directly from fixtures. Sitemap and agent indexes are generated from this shared list at request time, so publishing needs no separately maintained XML file.

```sh
curl -i https://design.drusellers.com/sitemap.xml
curl https://design.drusellers.com/robots.txt
curl -H 'Accept: text/markdown' https://design.drusellers.com/tokens/spacing
curl 'https://design.drusellers.com/.well-known/search?q=density'
npx playwright test e2e/agents.spec.ts
```

After deploying, scan `https://design.drusellers.com` with [isitagentready.com](https://isitagentready.com/?profile=content), using the **Content Site** profile. DNS-AID/DNSSEC requires separate domain configuration; this implementation does not claim DNS discovery, OAuth, MCP, payment or commerce capabilities. Cloudflare zone-level bot policies and edge transformations can override application behavior, so verify the deployed endpoints rather than assuming local checks establish a public score.

## Deployment

The site runs on Cloudflare Workers at https://design.drusellers.com. The custom domain in `wrangler.jsonc` lets Cloudflare manage DNS and HTTPS without changing the apex site. The default `workers.dev` hostname and preview URLs are disabled.

```sh
npx wrangler login      # authenticate with the account that owns drusellers.com
npx wrangler whoami     # verify the target account before deploying
npm run deploy         # build and publish the site and its custom domain
```

If login has access to multiple accounts, select the account that owns `drusellers.com` (or set `CLOUDFLARE_ACCOUNT_ID`) before deploying. Do not replace existing DNS records if Cloudflare reports a hostname conflict; inspect the existing destination first.

`npm run cf-typegen` regenerates local Worker types after binding/configuration changes. `npx wrangler deploy --dry-run` validates packaging after a build without publishing. The Cloudflare Vite plugin generates the deployable configuration under `dist/`; edit the root `wrangler.jsonc`, not generated files.

## Source lineage

- `../site/` — layered token architecture and numbered surfaces
- `../../chalkmd/browser/apps/design/` and its design-system package — standalone workbench and theme/density patterns
- `../../drusellers/site/` — interactive specimens and editorial patterns
- `../../randy/styleguide/` — typography roles, type scale, spacing roles, and density thinking; no RANDYS branding or font dependencies copied
