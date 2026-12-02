# Review: enhance-dock-parity — verify

**Stage:** verify
**Verdict:** pass
**Counts:** critical 0 · major 0 · minor 0
**Reviewer:** reviewer agent
**Date:** 2026-12-02

## Summary

All four r1 findings (F-01 to F-04) are fixed, and this round found nothing new. `dock.component.ts` differs from the version r1 reviewed by exactly one line, the new `position` TSDoc. Removing that line from the current file reproduces r1's hash `56924a72…` exactly. The locked tests from T001 to T003 still match their hashes, and focused Jest passes (4 suites, 25 tests). All three requirements stay met.

## Findings

None.

### Follow-up of r1 findings

- **F-01 (fixed):** each tile in `dock-template.demo.ts:18-23` now pairs a light tint with a 700 tone and has a `dark:` pair (`bg-*-100 text-*-700 dark:bg-*-900 dark:text-*-200`; surface 200/700 and 700/100). Every token exists in `tailwind-theme-medraui.css`. Computed contrast in light mode: teal-700 on teal-100 about 4.8:1, green-700 on green-100 about 4.6:1, amber-700 on amber-100 about 4.5:1. The dark-mode pairs are higher. All are above the 3:1 non-text minimum.
- **F-02 (fixed):** the new unlocked `dock-review.spec.ts` checks three things:
  - Clicking a `url` item runs its command.
  - Space on a `url` link calls `preventDefault` and runs the command.
  - A `top` dock puts `origin-top` on every item.

  T007 records a real red: the Space assertion failed while the handler was removed. T008 is green. The Space handler (`dock.component.ts:332-337`) is generic over `HTMLAnchorElement`, so the `url` case covers `routerLink` items as well, and NAV-038.S1 already covers Router navigation on click.
- **F-03 (fixed):** `plan.md:33` now describes the `medButton` `aria-pressed` group. Its rationale is accurate: in single mode, `med-select-button` renders `role="radio"` (`select-button.component.ts:62`), which the locked E2E's `getByRole('button')` would not find.
- **F-04 (fixed):** `dock.component.ts:215` now documents `position`'s values and layouts.

### Lock and test integrity

- T001–T003: `dock-layout.spec.ts`, `dock-links.spec.ts` and `e2e/site/dock-docs.spec.ts` still match their `test_hashes`.
- T007: the CLI locked `dock.component.ts` at T007. T008's user-authorized `--allow-test-edit` re-baselined that lock to `f918c943…`, and the stored snapshot is byte-identical to the current file. T008's evidence line records the edit: +2/-1, restoring the Space branch and adding the TSDoc. No test file was changed.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `NAV-020` | Carried from r1: `dock-layout.spec.ts:80,107,127,139,161` (S1–S5), with T001 red and T004 green. Re-checked this round: the only component change is the `position` TSDoc, and `dock-review.spec.ts` adds `origin-top` for a `top` dock. `medra coverage` 8/8 | met |
| `NAV-038` | `dock-links.spec.ts:97,141` (S1, S2) carried from r1. Re-inspected: `dock-review.spec.ts:39,46` cover the `url` command and Space activation on links, with T007 red and T008 green | met |
| `NAV-039` | `e2e/site/dock-docs.spec.ts:15` (S1) carried from r1. Re-inspected: the Template demo's tile change keeps `data-testid="dock-tile"` and `dock-dot`. T008's green evidence includes `build:site` and the E2E | met |
