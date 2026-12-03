# Accessibility review

## Status and scope

This is an engineering review, **not a WCAG conformance certification or a manual screen-reader sign-off**.

Reference: WCAG 2.2 A/AA, with additional axe best-practice checks.

**Recorded outcome:** all 112 scans reported no detected violations within the scope and exception below. The full regression suite passed: 64 unit/integration tests + 95 browser tests. Lint, TypeScript, production build, and production-page hydration also passed. This does not resolve the pending human checks.

- 22 representative routes × 4 themes = **88 initial-state scans**.
- Invalid settings form, blocking-banner/open-toast feedback, local-note tab, unsaved-work decision, invalid selection groups, and immediate switch on × 4 themes = **24 additional scans**.
- Themes: Light, Dark, Solarized light, Solarized dark.
- Chromium via Playwright; comfortable density for axe scans. Existing component/pattern suites cover compact density and additional interactive states.
- Separate browser checks cover keyboard interaction, 320 CSS px layout, 200% root text with text-spacing overrides, preference emulation, and query-focus preservation.
- This is not every possible URL, filter combination, viewport, or state.

Run:

```sh
npm run test:a11y
npx playwright show-report
```

The HTML report contains each scan's full axe violations and **incomplete** results. Incomplete checks are not passes; review them alongside the human checklist below.

## Findings and changes

| Finding                                                                            | Change                                                                                                                                                  | Regression evidence                                                                                          |
| ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Several pages had indistinguishable complementary landmarks.                       | Give the workbench sidebar a name, and distinguish the light/dark static popover specimens.                                                             | Route scans in all four themes.                                                                              |
| Repeated hierarchy/card examples exposed identically named task/context regions.   | Include each example's treatment in region names; preserve its visible words, headings, and order.                                                      | Axe scans and unchanged-content comparison tests.                                                            |
| Keyboard navigation to a new client-side page left focus at an unhelpful location. | Focus main after a resolved pathname change, without forcing an extra scroll. Do not reset focus for search/sort query changes or on initial hydration. | Keyboard navigation and query-focus checks.                                                                  |
| Enlarged text with spacing overrides could widen the settings page.                | Allow long words to wrap; base the form/annotation split on available container width, including the enlarged rem measure.                              | 200% root text plus spacing overrides on every reviewed route; settings remain one column under that stress. |
| A fixed toast covered a later keyboard target on a narrow screen.                  | Keep the toast in document flow below 55rem. Its persistent confirmation, dismissal, and focus restoration remain intact.                               | Tab through the open toast and subsequent controls at 320 CSS px; verify focused target hit-testing.         |
| Generic focus styling bypassed the CSS width/offset roles.                         | Consume the existing focus-width and focus-offset tokens.                                                                                               | Keyboard focus and forced-colors browser checks.                                                             |

## Narrow teaching exception

The Surfaces route deliberately includes two nonessential, labeled, low-contrast illustrations:

```css
.surface-contrast-patch[data-pairing="incorrect"]
```

Only those nodes are excluded, only on that route. Axe still scans the explanatory labels, measured results, correct examples, and every other element. The independent surfaces tests require the incorrect examples to remain below 4.5:1 and their labels to identify the failure. There is no global contrast-rule suppression.

## Browser interaction checks

- Initial Tab reaches the visible skip link; Enter focuses main.
- Disclosure uses a native button with expanded/controls relationships; focus stays on the trigger. Hidden content is not keyboard reachable.
- Routine confirmation updates a persistent, initially empty polite channel and remains visible without autofocus. This verifies markup/state, **not spoken delivery**.
- Client navigation gives main a starting point; table filter changes keep focus in the search field.
- Page/sub-nav tabs remain real links with current-page markers. Local tab panels use manual activation, one roving tab stop, Home/End and wrapping arrows, stable relationships, and retained state. Contents anchors focus headings; named return links preserve table query context.
- The continuation rehearsal covers clean continuation, keep editing, save/normalize, discard, invalid input, and the last local saved baseline. Its scope is explicitly not a global exit guard.
- Selection checks cover native radio arrows, Space toggles, stable switch naming and immediate effects, mixed/all/none aggregate selection, disabled-option exclusion, native FormData, dependent select omission, linked group errors, local save/cancel baselines, compact targets, and forced-colors fallback. Selection paint uses the existing semantic action/field tokens; native indicators are not replaced with inaccessible div controls.
- No positive tabindex is introduced.
- At 320 CSS px, the reviewed routes do not widen the document; necessary wide tables scroll locally.
- At a 1280 CSS px viewport, 200% root text plus WCAG-style line/word/letter/paragraph spacing does not cause document overflow or vertically clipped native controls.
- Forced-colors emulation keeps the native select indicator and visible focus in all four themes. Reduced-motion media-query changes are reported correctly; the foundation example has no running document animation.

These checks complement existing form error/retry/cancel, table sort/detail-return, feedback dismissal, and keyboard-focus tests. They do not prove every task is usable.

## Still needs a human pass

- **VoiceOver + Safari:** headings/landmarks, the skip link, client navigation, field hints/errors, invalid-form summary links, table headers and sorting, disclosure state, and one-time/repeated polite announcements.
- **A second screen-reader/browser combination:** especially table relationships, native select behavior, disabled/read-only distinctions, and announcement timing. Chromium's accessibility tree is not speech output.
- **Actual browser zoom:** 200% and 400%, including return navigation, overlays, focus visibility, long content, and text spacing. The root-font test is not browser zoom; 320 CSS px is equivalent reflow coverage, not an OS zoom measurement.
- **Real OS forced colors/high contrast and reduced motion:** inspect native menus, diagrams, focus, controls, and state distinctions. Browser media emulation is not a full OS environment.
- **Touch, switch, and voice input:** usable targets, visible names matching spoken commands, and predictable order.
- **Disabled-user task testing:** understand the work, recover from failures, and complete the task without relying on color or memorized layout.
- Inspect axe incomplete results; assess meaningful reading order, link purpose, copy clarity, and non-text contrast that cannot be established by scanning alone.

No claim is made that these pending checks were performed.
