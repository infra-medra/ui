# Review: enhance-toolbar-parity — verify

**Stage:** verify
**Verdict:** pass
**Counts:** critical 0 · major 0 · minor 0
**Reviewer:** reviewer agent
**Date:** 2026-12-02

## Summary

Round 3 fixes both open findings from r2. Pressed formatting buttons now contrast clearly with the toolbar in light and dark mode. The added TSDoc lines are wrapped within 100 columns, and the only line over 100 is the toolbar class string, which predates this change. No test file changed since r2, T009's evidence is green, and all three requirements remain met. The only remaining item is r1 F-08, which the user deferred.

### Resolution of r2 findings

| r2 finding | Status | Evidence |
|---|---|---|
| F-01 | fixed | `toolbar-accessibility.demo.html:12-13`: when pressed, the button uses `variant="filled"` with `severity="contrast"`, so its background is `bg-surface-950` in light mode and `bg-surface-0` in dark mode (`FILLED_SEVERITY_CLASSES.contrast` in `button.styles.ts`). The toolbar background is `bg-surface-0` in light and `bg-surface-800` in dark, so the pressed state is well above 3:1 in both themes. The text and icon colours (`text-surface-0` / `dark:text-surface-950`) and the focus ring (`ring-surface-950` / `dark:ring-surface-0`) also stay visible. Unpressed buttons keep `secondary`/`text`. |
| F-02 | fixed | `toolbar.component.ts`: the **Regions** paragraph and the `centerClass` TSDoc are rewrapped; the only line over 100 columns is the pre-existing toolbar class string (line 81) |
| r1 F-08 | deferred by the user | locked E2E; not counted |

### Regression check

- `toolbar.component.ts`: only comment lines changed; the template and the logic are the same as in r2.
- `toolbar-accessibility.demo.html`: the prose in `toolbar-accessibility.txt` still matches the demo. The E2E selectors (the toolbar's name, buttons in DOM order, Tab and ArrowRight) do not depend on the severity.
- The test files `toolbar-layout.spec.ts`, `toolbar-semantics.spec.ts`, `toolbar-review.spec.ts`, `toolbar.component.spec.ts` and `e2e/site/toolbar-docs.spec.ts` have the same modification times as in r2.

## Findings

None.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `BTN-013` | carried from r2: `toolbar-layout.spec.ts:86-130` (S1–S4), T001 red → T004 green | met |
| `BTN-014` | carried from r2: `toolbar-semantics.spec.ts:25-70` (S1–S4) and `toolbar-review.spec.ts:5-13`, T002/T007 red → T004/T008 green | met |
| `BTN-016` | `e2e/site/toolbar-docs.spec.ts:9-85`, green after T009 (T009 evidence line); `medra coverage` 9/9; Accessibility demo re-inspected for the pressed state | met |
