# Review: redesign-foundations — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 0 · minor 1
**Reviewer:** reviewer agent
**Date:** 2026-12-04

## Summary

The `redesign-foundations` implementation satisfies all three requirements (`FND-001`, `FND-002`, `FND-003`) with clean standalone Angular components, SSR-safe clipboard and navigation handling, and passing unit and Playwright e2e coverage. One minor test-completeness gap was found in `e2e/site/foundations-theming.spec.ts`, where the `FND-003.S1` test verifies the generated CSS output but does not assert the live preview container's updated brand tint.

## Findings

### F-01 [minor] `FND-003.S1` e2e test does not assert live preview brand tint update

**Where:** `e2e/site/foundations-theming.spec.ts:5-19` · FND-003.S1 / T006
**Problem:** Scenario `FND-003.S1` requires that selecting a preset or entering a custom hex updates both the generated CSS block and the live preview ("and the live preview reflects the new brand tint"). While `FoundationsThemingComponent` binds `[style]="previewStyleVars()"` on `data-testid="theming-preview-light"` and `data-testid="theming-preview-dark"`, `e2e/site/foundations-theming.spec.ts` only asserts `theming-css-output` and does not assert the updated `--color-brand-500` CSS variable or computed color on the preview container.
**Fix:** Add an assertion in `e2e/site/foundations-theming.spec.ts` checking that `main.getByTestId('theming-preview-light')` reflects `--color-brand-500: #6366f1` after selecting Indigo and `--color-brand-500: #e11d48` after entering `#e11d48`.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `FND-001` | `projects/site/src/app/nav/site-nav.ts:168-204`, `projects/site/src/app/nav/site-nav.spec.ts:17-40`, `e2e/site/foundations.spec.ts:33-51`, tasks T001–T003 | met |
| `FND-002` | `projects/site/src/app/pages/docs/foundations/foundations-color.component.ts:302-336`, `e2e/site/foundations-color.spec.ts:5-13`, tasks T004–T005 | met |
| `FND-003` | `projects/site/src/app/pages/docs/foundations/brand-color-generator.ts:241-307`, `projects/site/src/app/pages/docs/foundations/brand-color-generator.spec.ts:10-63`, `projects/site/src/app/pages/docs/foundations/foundations-theming.component.ts:357-447`, `e2e/site/foundations-theming.spec.ts:5-19`, tasks T006–T007 | met |
