# Review: enhance-toolbar-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 1 · minor 1
**Reviewer:** reviewer agent
**Date:** 2026-12-02

## Summary

Round 2 resolves r1's F-01, F-03, F-04, F-06 and F-07. F-05 is closed as a recorded lesson, and the user accepted F-08 as deferred, since it would need an edit to the locked E2E. The new test from T007 was red before T008 turned it green. The locked spec files (`toolbar-layout.spec.ts`, `toolbar-semantics.spec.ts`, `e2e/site/toolbar-docs.spec.ts`, `toolbar.component.spec.ts`) are unchanged since r1, and all three requirements are still met. F-02 is only partly fixed: in dark mode a pressed formatting button has the same background as the toolbar, so the pressed state is still invisible there, and in light mode its contrast with the toolbar is about 1.1:1.

### Resolution of r1 findings

| r1 finding | Status | Evidence |
|---|---|---|
| F-01 | fixed | `toolbar-custom.demo.html:7-24`: each item carries `medToolbarStart`/`medToolbarEnd` directly, so `startClass="gap-6"` and `endClass="gap-3"` now set the visible spacing; `toolbar-custom.txt` matches |
| F-02 | partly fixed | see F-01 below |
| F-03 | fixed (documented) | `toolbar.directives.ts:9-11`, component TSDoc **Regions** paragraph, `.changeset/toolbar-parity.md` last sentence |
| F-04 | fixed | `toolbar.component.ts:42` binds `ariaLabelledBy() \|\| null`; `toolbar-review.spec.ts:5-13`, T007 red → T008 green |
| F-05 | closed | recorded as a lesson; no code change needed |
| F-06 | fixed | `toolbar-basic.demo.html:37` `aria-live="polite"` |
| F-07 | fixed | the `nav` landmark is removed from `toolbar-custom.demo.html` |
| F-08 | deferred by the user | locked E2E; not counted |

## Findings

### F-01 [major] Pressed formatting buttons are invisible in dark mode and barely visible in light mode

**Where:** `projects/site/src/app/pages/docs/components/demos/toolbar-accessibility.demo.html:12` · BTN-016, Article VI (r1 F-02)
**Problem:** A pressed button now uses `variant="filled"` with `severity="secondary"`. In `projects/medra/ui/src/lib/button/button.styles.ts`, `FILLED_SEVERITY_CLASSES.secondary` gives it `bg-surface-100 dark:bg-surface-800`. The toolbar container's background is `bg-surface-0 dark:bg-surface-800` (`toolbar.component.ts`, `toolbarClass`).
- In dark mode, a pressed button's background is the same token as the toolbar's, so pressed and unpressed buttons look identical. This is the defect r1 F-02 reported, now limited to dark mode.
- In light mode, slate-100 on white is about 1.1:1. That is far below the 3:1 that WCAG 1.4.11 requires for a visual cue that identifies a component's state.
**Fix:** Use a pressed style that contrasts with the toolbar in both themes:
- `severity="contrast"` when pressed (`bg-surface-950` in light, `bg-surface-0` in dark), or
- `severity="primary"` with `variant="filled"` when pressed, keeping `secondary`/`text` when not pressed.
For example: `[severity]="active().includes(style.label) ? 'contrast' : 'secondary'"` and `[variant]="active().includes(style.label) ? 'filled' : 'text'"`.

### F-02 [minor] Component TSDoc line exceeds the repo's print width

**Where:** `projects/medra/ui/src/lib/toolbar/toolbar.component.ts:22` · T008
**Problem:** This line was added in round 2 to document the required import. It is 110 characters long, while `.prettierrc` sets `printWidth: 100`. Prettier does not rewrap comments, so it will stay this long.
**Fix:** Rewrap the **Regions** paragraph to 100 columns or fewer.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `BTN-013` | carried from r1: `toolbar-layout.spec.ts:86-130` (S1–S4), T001 red → T004 green; region code unchanged in round 2 | met |
| `BTN-014` | `toolbar-semantics.spec.ts:25-70` (S1–S4, carried from r1) plus `toolbar-review.spec.ts:5-13` (empty `ariaLabelledBy`), T007 red → T008 green; `medra coverage` 9/9 | met |
| `BTN-016` | `e2e/site/toolbar-docs.spec.ts:9-85` (unchanged, green after T008); re-inspected demos: Custom start and end regions only with an effective `startClass`, Basic status reported and announced, Accessibility toolbar named by its heading with Tab order | met |
