# Review: add-accordion-toggleicon-template — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 0 · minor 1
**Reviewer:** reviewer agent
**Date:** 2026-11-26

## Summary

`REQ CNT-099` is implemented in `AccordionTabComponent` with `AccordionToggleIconContext` exported through `public-api.ts`, `<ng-template #toggleicon>` rendering inside the header button with `{ $implicit: expanded(), active: expanded() }`, unit test `[CNT-099.S1]`, Indicator demo + E2E coverage, and a `minor` changeset. All applicable Constitution articles pass, TDD evidence (`T001` red, `T002` and `T003` green) and `suite: green` are intact, and the `add-accordion-toggleicon-template` edits match its proposal scope (other diffs vs `diff_base: c205169` belong to three uncommitted 2026-11-26 archived changes in `docs/changes/archive/INDEX.md`). One minor finding is recorded because `[CNT-099.S1]` does not explicitly assert that the default `<med-icon>` element is omitted when `#toggleicon` is supplied or that collapsing resets `active` to `false`.

## Findings

### F-01 [minor] Custom #toggleicon test does not assert replacement of default <med-icon> or collapse reset

**Where:** `projects/medra/ui/src/lib/accordion/accordion.component.spec.ts:284-311` · CNT-099 / CNT-099.S1
**Problem:** `REQ CNT-099` states that `#toggleicon` replaces the default chevron `<med-icon>` indicator, and Scenario `CNT-099.S1` describes updates on expand/collapse. The test verifies `.custom-toggleicon` renders `'CLOSED-0'` initially and `'OPEN-1'` after clicking to expand, but never checks `button.querySelector('med-icon')` is `null` (so rendering both indicators side-by-side would still pass) and does not click again to confirm collapse returns `'CLOSED-0'`.
**Fix:** Add `expect(button.querySelector('med-icon')).toBeNull();` in `[CNT-099.S1]`, then click `button` a second time, call `fixture.detectChanges()`, and assert `expect(button.querySelector('.custom-toggleicon')?.textContent?.trim()).toBe('CLOSED-0');`.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `CNT-099` | `projects/medra/ui/src/lib/accordion/accordion-tab.component.ts:8-12,55-59,80`; `projects/medra/ui/src/public-api.ts:112`; `projects/medra/ui/src/lib/accordion/accordion.component.spec.ts:284-311` (`[CNT-099.S1]`); `e2e/site/accordion-docs.spec.ts:278-281`; tasks `T001` (red), `T002` (green), `T003` (green); `suite: green` | met |
