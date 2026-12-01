# Review: enhance-skeleton-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 0 · minor 2
**Reviewer:** reviewer agent
**Date:** 2026-12-01

## Summary

Both requirements are implemented as the deltas describe, the suite is green, every task has its red or green evidence, and no existing test was edited (`skeleton.component.spec.ts` and the DataTable specs are unchanged against `8e2b0bf`). Every claim in the prose, TSDoc and changeset matches the code. A Tailwind v4.3.3 compile of `projects/site/src/styles.css` generates `.motion-reduce\:after\:hidden::after { display: none }` inside `@media (prefers-reduced-motion: reduce)`. The custom `mergeClasses` replaces `bg-surface-200`/`dark:bg-surface-700` with `bg-brand-100`/`dark:bg-brand-900` and keeps every `after:` shimmer class. The two minor findings are about how much the FBK-020.S1-tagged E2E test asserts (Article XI).

Checks with no finding:
- **Reduced motion:** the class sits only in the `wave` variant, so `animation="none"` is unchanged. The lib's `entry.css` and the showcase entry also scan `lib/**`, so the shipped CSS includes the rule.
- **Color demo:** `--color-brand-100` and `--color-brand-900` exist in `tailwind-theme-medraui.css`, and the compiled CSS has both utilities, with `dark:` resolved through `@custom-variant dark`.
- **`aria-busy`:** the TSDoc, `skeleton-accessibility.txt` and the demo all describe the same pattern, which the plan and FBK-020.S1 require: a container with `aria-busy="true"` and `sr-only` text, with the skeletons `aria-hidden`.
- **DataTable:** `data-table.component.ts` uses `<med-skeleton height="1rem" />` with the default `wave`. The change only adds a reduced-motion rule on `::after`, with no layout, size or color effect. No DataTable Jest or E2E assertion reads skeleton classes or the animation; they count `med-skeleton` elements only. `data-table-loading-skeleton.txt` makes no claim about motion, so it is still accurate.

## Findings

### F-01 [minor] The FBK-020.S1-tagged test does not assert the reduced-motion clause

**Where:** `e2e/site/skeleton-docs.spec.ts:17` · FBK-020.S1 · Article XI
**Problem:** The last Then clause of FBK-020.S1 is "under reduced motion no shimmer is shown". The test tagged `@scenario FBK-020.S1` (lines 17–82) never calls `emulateMedia({ reducedMotion: 'reduce' })`. The clause is checked only in the separate test tagged `FBK-015.S3` (line 84). Article XI asks every tagged test to assert each Then clause of its scenario, and the plan's Constitution Check claims a pass for XI.
**Fix:** Add `// @scenario FBK-020.S1` to the reduced-motion test at line 84 next to its FBK-015.S3 tag. Alternatively, add a reduced-motion assertion on the Basic demo (`::after` display `none`) at the end of the FBK-020.S1 test.

### F-02 [minor] The Grid and Card assertions count elements but do not check the layout

**Where:** `e2e/site/skeleton-docs.spec.ts:65`, `e2e/site/skeleton-docs.spec.ts:71` · FBK-020.S1
**Problem:** The scenario says "Grid shows a grid of tiles" and "Card shows a card-shaped layout". The test only asserts `app-skeleton-grid-demo med-skeleton` has a count of 6 and the card demo has at least 5 skeletons. A one-column stack of six bars, or five loose bars with no card frame, would also pass. List and DataTable are asserted structurally (`li` count, `thead th`/`tbody tr`/`td` counts), but Grid and Card are not.
**Fix:** For Grid, assert that the container's computed `display` is `grid`, or that the six tiles' bounding boxes span three distinct `x` positions. For Card, assert a bordered wrapper (for example, the demo's root has a non-zero `borderTopWidth`) that holds the circle avatar.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `FBK-015` | `skeleton-parity.spec.ts:29`, `:39`, `:46` (S1–S3, red T001 then green T003). E2E `skeleton-docs.spec.ts:84` (S3 in Chromium with `emulateMedia`, green T004). Site CSS compile confirms the `prefers-reduced-motion` rule. Existing `skeleton.component.spec.ts` is unchanged | met |
| `FBK-020` | `skeleton-docs.spec.ts:17` (eight TOC anchors, `h2` ids, 9 prose and 9 code blocks, one demo per section, per-section content checks). The reduced-motion clause is checked at `:84`. Red T002, then green T004 (`npm run build:site && npx playwright test ... skeleton-docs.spec.ts` exit 0). See F-01 and F-02 | met |
