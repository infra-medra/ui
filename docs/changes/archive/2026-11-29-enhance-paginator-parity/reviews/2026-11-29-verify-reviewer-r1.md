# Review: enhance-paginator-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 2 · minor 0
**Reviewer:** reviewer agent
**Date:** 2026-11-29

## Summary

All eight touched requirements (NAV-026 to NAV-033) are implemented in `paginator.component.ts`, and each scenario is covered by a test that asserts its Given and Then clauses. The CLI flagged seven test files as possibly weakened. Each one was adapted because the page-size control moved from a native `<select>` to `med-select`, and each still asserts the same values and outcomes, so none was weakened. The focused Jest run (5 suites, 400 tests) passes. The most important finding is that the Playwright check for NAV-033.S2 (scroll height), which the plan's Article V row promised, was never written. The second finding is a duplicate import in a spec file that is now a TypeScript compile error.

## Findings

### F-01 [major] NAV-033.S2 has no real-browser check, though the plan promised one

**Where:** `docs/changes/enhance-paginator-parity/plan.md:15` · NAV-033.S2, Article V
**Problem:** The plan's Article V gate passes on the claim that "NAV-033.S2 (scroll height) and NAV-032.S1 also get Playwright checks". The only new E2E file, `e2e/site/paginator-docs.spec.ts`, never checks `dropdownScrollHeight` or `dropdownIcon`. No docs demo uses either input (a grep for `dropdownScrollHeight` under `e2e/` and `projects/site/src` finds nothing). NAV-033.S2 is covered only by the jsdom test at `projects/medra/ui/src/lib/paginator/paginator.component.spec.ts:697`. That test fakes `clientHeight`/`clientWidth` on `HTMLElement.prototype` and reads the viewport's inline `style.height`, so it never measures the rendered list height that the scenario's "is 160px tall" describes.
**Fix:** Pick one of two fixes. (a) Add a Playwright assertion that opens a page-size dropdown with `dropdownScrollHeight="160px"` and more options than fit, then checks that the listbox viewport's `boundingBox().height` is 160. For that you need a demo, or an addition to an existing one, that uses `dropdownScrollHeight`/`dropdownIcon`. (b) Amend the plan's Article V row so it no longer claims a Playwright check for NAV-033.S2, with the user's approval.

### F-02 [major] Duplicate `SelectComponent` import is a TypeScript compile error

**Where:** `projects/medra/ui/src/lib/data-table/data-table.component.spec.ts:7` and `:11` · T005
**Problem:** T005 added `import { SelectComponent } from '../select/select.component';` at line 11, but line 7 already imports it. `npx tsc -p projects/medra/ui/tsconfig.spec.json --noEmit` reports `error TS2300: Duplicate identifier 'SelectComponent'` at lines 7 and 11. Jest still passes because ts-jest does not fail on this diagnostic, so the green suite hides the error. The other spec type errors that tsc reports (in `tree-table.component.spec.ts`, DAT-067/DAT-068) already exist at `3c9bf8c`. This one is new in this change.
**Fix:** Delete the duplicate import at line 11 and keep the `SelectOption` import, then re-run `tsc -p projects/medra/ui/tsconfig.spec.json --noEmit` and confirm the TS2300 errors are gone.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `NAV-026` | `paginator.component.spec.ts:509` (S1: no page buttons, summary "11 - 20 of 120", ArrowRight Prev→Next), `:533` (S2: `aria-live="polite"`), and a default-true test; `renderedPages`/slot math in `paginator.component.ts`; T001 red, T003 green | met |
| `NAV-027` | `paginator.component.spec.ts:541` (S1: "1 of 5" → "3 of 5", end context, document order before/after the toolbar), and a no-template test; T003 green | met |
| `NAV-028` | `paginator.component.spec.ts:572` (S1: `arrow-right` icon, label "Next page"), and a defaults/overrides test for the other three icons; T003 green | met |
| `NAV-029` | `paginator.component.spec.ts:606` (S1: `first` 6, one `pageChange` with page 6), plus tests for default off, 1-based options independent of the jump input, and following navigation; E2E jump in `e2e/site/paginator-docs.spec.ts`; T004 green | met |
| `NAV-030` | `paginator.component.spec.ts:640` (S1: rows 97, first 0, one page, emit, "All" stays selected); E2E show-all in `paginator-docs.spec.ts`; T004 green | met |
| `NAV-031` | `paginator.component.spec.ts:663` (S1: "Showing 12.491-12.500 of 12.500", last page button "1.250"), plus a no-locale test with plain numbers; E2E localization demo; T006 green | met |
| `NAV-032` | `e2e/site/paginator-docs.spec.ts:24` (10 TOC links resolve, prose and code-block counts, a demo per section with interactions, zero console/hydration errors); `EXAMPLES` in `paginator.page.ts`; T002 red, T007 green | met |
| `NAV-033` | `paginator.component.spec.ts:683` (S1: "10 per page"/"20 per page", choosing sets rows 20), `:697` (S2: trigger icon `chevron-up-down`, viewport `style.height` 160px), and an `appendTo` test; T004 green. The S2 real-browser check is missing (F-01) | met |
