# Review: enhance-order-list-templates — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 0 · minor 2
**Reviewer:** reviewer agent
**Date:** 2026-11-30

## Summary

All five requirements (SEL-041 modified, SEL-042 to SEL-045 added) are implemented as the deltas describe. Each of the 17 scenarios has a test that asserts its Given and Then clauses. The suite is green, and no test was weakened: the only line removed from `e2e/site/order-list-docs.spec.ts` is the base `SECTION_IDS` list, which was replaced by a superset. The surface checklist in the plan is fully covered, and the existing filter, dataKey, keyboard, drag and event paths are unchanged. The more important of the two minor findings: the new unnamed-template lookup changes query depth compared with the old `contentChild.required(TemplateRef)`, and no test or note covers that change.

## Findings

### F-01 [minor] The unnamed item template is no longer found when it is not a direct child

**Where:** `projects/medra/ui/src/lib/order-list/order-list.component.ts:270` · SEL-044
**Problem:** Before this change, the item template came from `contentChild.required(TemplateRef)` (da3c1d8, line 193). Signal `contentChild` searches descendants by default. The fallback now uses `contentChildren(TemplateRef)`, which defaults to `descendants: false`, so only direct children of `med-order-list` are found. Before, an unnamed `<ng-template let-item>` wrapped in an `<ng-container>` (or another non-direct position) was found. Now it is silently skipped and the rows render the item as text. The changeset says the unnamed template "keeps working" without noting the narrower lookup, and no test fixes the lookup depth either way. PickList uses the same pattern (`pick-list.component.ts:462`), so this is a consistency choice, not a single-file slip.
**Fix:** Do one of the following. (a) Document in the class TSDoc and in `.changeset/order-list-templates.md` that the unnamed item template must be a direct child of `med-order-list`, and add an untagged test that pins this. (b) Or query with `contentChildren(TemplateRef, { descendants: true })`, keep the anchor-node exclusion from D-01, and add a test with a wrapped unnamed template.

### F-02 [minor] No test pins the precedence of `#item` over an unnamed template

**Where:** `projects/medra/ui/src/lib/order-list/order-list.component.spec.ts:1591` · SEL-044
**Problem:** SEL-044 orders the templates as "`#item`, else the first projected template without a reference name, else text". The tests cover `#item` on its own (S1), unnamed next to `#header` (S4) and no template (S3). No test projects both an `#item` and an unnamed template, so `itemTemplate = namedItemTemplate() ?? unnamedItemTemplate()` (line 293) could be reversed and the suite would still pass.
**Fix:** Add an untagged test to `describe('SEL-044: …')`. Project an unnamed template before an `#item` template, each rendering a distinct marker class, and assert that every option renders only the `#item` marker.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `SEL-041` | E2E `e2e/site/order-list-docs.spec.ts:15` covers the 8 `SECTION_IDS`, Checkbox (select, clear, mixed), Meta key (plain, Ctrl/Meta, Shift) and Template (header, item index, empty). Page `order-list.page.ts` has the `EXAMPLES` index with 8 entries and the new demos and prose (in English). T002 red, T006 green (`build:site` + Playwright) | met |
| `SEL-042` | Jest S1–S5 at `order-list.component.spec.ts:1363/1383/1400/1419/1431`: name with and without header, `aria-checked` true/mixed/false, click/Space/Enter, unavailable when empty, disabled, all-disabled or filtered-out (`aria-disabled`, `tabindex=-1`, no selection), `aria-hidden` indicators. Untagged tests: custom `selectAllLabel`, `tabindex=0` when available, no indicator without `showCheckbox`, move buttons after select-all. T001 red, T003 green | met |
| `SEL-043` | Jest S1–S3 at `:1525/1544/1558` (plain replaces, Ctrl and Meta toggle, Shift range skipping disabled "C", default toggling). Untagged tests: Shift click with no anchor, plain click on a disabled option. T003 green | met |
| `SEL-044` | Jest S1–S4 at `:1645/1655/1664/1671` (context `$implicit`/`index`/`selected`/`disabled`, `#header` without `header`, text fallback, unnamed template after `#header`). T004 green. See F-01 and F-02 | met |
| `SEL-045` | Jest S1–S4 at `:1750/1769/1777/1787` (`#filter` with `options.filter`/`options.reset`, the `filter` emit payload and no built-in box; `#empty`; `#emptyFilter`; the four icon templates with `aria-label` kept and no `med-icon`). T005 green, `build:ui` | met |
