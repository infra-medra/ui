# Review: enhance-badge-parity — verify

**Stage:** verify
**Verdict:** fail
**Counts:** critical 2 · major 1 · minor 1
**Reviewer:** reviewer agent
**Date:** 2026-12-03

## Summary

The Badge documentation page (`badge.page.ts`), its seven demo components, prose blocks, API table, and icon registrations in `app.config.ts` implement `FBK-022`, and `npm test` (`suite`) is green. However, the verification fails because `e2e/site/badge-docs.spec.ts` violates Constitution Article XI: it checks a non-existent `[data-med-icon-missing]` attribute instead of `IconComponent`'s dashed `<rect stroke-dasharray>` placeholder and omits assertions for Overlay badges, Button `medButton` badges, and six distinct severities. Note that `git diff abb0287` also includes uncommitted changes from the already-archived `enhance-avatar-parity` change alongside `enhance-badge-parity`.

## Findings

### F-01 [critical] Missing-icon placeholder test checks a non-existent `[data-med-icon-missing]` attribute

**Where:** `e2e/site/badge-docs.spec.ts:89` · FBK-022.S1 / Constitution Article XI
**Problem:** To cover *"and no demo shows the missing-icon placeholder"*, line 89 asserts `await expect(page.locator('med-icon [data-med-icon-missing]')).toHaveCount(0)`. In `projects/medra/ui/src/lib/icon/icon.component.ts:251-253,298-300`, `IconComponent` never emits `data-med-icon-missing`; missing or invalid icons render `<rect x="10%" y="10%" width="80%" height="80%" rx="2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3 2" opacity="0.6"/>` inside `<svg>`. Because `[data-med-icon-missing]` does not exist anywhere in the codebase, line 89 passes even when missing-icon placeholders are rendered, and the console listener on lines 26–28/90 does not catch fallback missing renders (`icon.component.ts:293-301`) or empty `name`.
**Fix:** Replace `page.locator('med-icon [data-med-icon-missing]')` on line 89 with `page.locator('app-component-doc med-icon svg rect[stroke-dasharray]')` (matching `e2e/site/avatar-docs.spec.ts:306`), and assert `expect(await overlayDemo.locator('med-overlay-badge med-icon svg').count()).toBe(3)` so all three Overlay demo icons are checked.

### F-02 [critical] Scenario test omits assertions for Overlay badges, Button `medButton` badges, and six distinct severities

**Where:** `e2e/site/badge-docs.spec.ts:57-58,72-77` · FBK-022.S1 / Constitution Article XI
**Problem:** Constitution Article XI requires every test tagged `// @scenario FBK-022.S1` to assert each clause of the scenario, yet three required demo clauses are unverified:
1. **Overlay (`lines 72-73`):** Only checks `med-overlay-badge med-icon svg` count `> 0`; never asserts that `<med-badge>` elements render inside `<med-overlay-badge>` (`med-overlay-badge med-badge`) or are visible.
2. **Button (`lines 76-77`):** Only checks `button[medbutton]` count `>= 2`; never asserts `ButtonDirective`'s `[data-med-button-badge]` elements (`projects/medra/ui/src/lib/button/button.directive.ts:99`) or their rendered values (`"8"`, `"2"`), so removing `badge` / `badgeSeverity` from `badge-button.demo.html` would still pass.
3. **Severity (`lines 57-58`):** Only checks `severityDemo.locator('med-badge')` count `6`; never asserts that the six badges render distinct severity colors/styles, so six identical primary badges would pass.
**Fix:** Assert that `overlayDemo.locator('med-overlay-badge med-badge')` has count 3 and each badge is visible; assert that `buttonDemo.locator('button[medbutton] [data-med-button-badge]')` has count 2 with text `['8', '2']` and distinct computed `backgroundColor` values; and assert that the 6 badges in `severityDemo.locator('med-badge > span')` produce 6 distinct computed `backgroundColor` values.

### F-03 [major] Basic, Size, Dot, and Accessibility assertions do not verify rendered behavior

**Where:** `e2e/site/badge-docs.spec.ts:53-54,64-69,80-86` · FBK-022.S1 / Constitution Article XI
**Problem:** Several section assertions check only element counts or width rather than the behavior specified in `FBK-022.S1`:
1. **Basic (`lines 53-54`):** Asserts `toHaveCount(4)` without verifying rendered count/value text (`"2"`, `"8"`, `"12"`, `"New"`).
2. **Size (`lines 64-69`):** Asserts increasing `getBoundingClientRect().width` across `"2"`, `"12"`, `"128"`, and `"999+"` (`badge-size.demo.html:2-5`), which already widens with character count even if `BadgeSize` (`SIZE_CLASS` in `badge.component.ts:7-12`, scaling height `h-4`..`h-7`) were ignored.
3. **Dot (`lines 80-82`):** Checks `[hidden]` attribute selectors (`:not([hidden])` / `[hidden]`) without verifying real-browser visibility (`toBeVisible()` / `toBeHidden()`) or compact dot rendering.
4. **Accessibility (`lines 85-86`):** Checks `.sr-only` count `1` without asserting `a11yDemo.locator('med-badge')` has count 2 (one labeled dot with `.sr-only` text `"Unread messages"` and one decorative dot without `.sr-only`).
**Fix:** Assert Basic badge text values (`['2', '8', '12', 'New']`); assert strictly increasing `getBoundingClientRect().height` across the 4 Size badges; assert `toBeVisible()` (with empty visible text) on the 2 active Dot badges and `toBeHidden()` on the `badgeDisabled` badge; and assert `a11yDemo.locator('med-badge')` has count 2 with 1 `.sr-only` element containing `"Unread messages"` and 1 decorative dot without `.sr-only`.

### F-04 [minor] Section prose adjacency, code-block content, and API table are not asserted

**Where:** `e2e/site/badge-docs.spec.ts:44-50` · REQ FBK-022 / FBK-022.S1
**Problem:** Lines 45–46 check only total page counts of `app-prose` and `app-code-block` (`SECTION_IDS.length + 1`) rather than verifying each `h2#${id}` has adjacent prose (`h2#${id} + app-prose`), a visible demo, and a non-empty code block, and the test omits any check for `<app-api-table>` / `#api-reference` (contrast `e2e/site/avatar-docs.spec.ts:230-237`).
**Fix:** Inside the section loop, assert `h2#${id} + app-prose` is visible, each demo is visible, and each section's `app-code-block pre code` is visible and non-empty; also assert `page.locator('#api-reference app-api-table')` has count 1 and is visible.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `FBK-022` | Implementation in `projects/site/src/app/pages/docs/components/badge.page.ts:35-150`, `projects/site/src/app/pages/docs/components/demos/badge-*.demo.*`, `projects/site/src/content/docs/badge-*.txt`, `projects/site/src/app/app.config.ts:56-64`, and tasks `T001`–`T003` (`docs/changes/enhance-badge-parity/tasks.md:7-12`); E2E test `e2e/site/badge-docs.spec.ts:16-93` fails Constitution Article XI (F-01–F-03) | partial |
