# Review: enhance-pick-list-templates — verify

**Stage:** verify
**Verdict:** pass
**Counts:** critical 0 · major 0 · minor 0
**Reviewer:** reviewer agent
**Date:** 2026-11-30

## Summary

Round 2 changes only two test files: `pick-list.component.spec.ts` and `e2e/site/pick-list-docs.spec.ts`. No library or site code changed. The new tests close all three r1 findings, F-01, F-02 and F-03. The 14 scenario tests are byte-identical to r1. The only red-version lines edited in the E2E spec are two comments (lines 61 and 81), so no assertion was weakened. T007 is green with `--allow-test-edit` evidence, and every requirement is met.

## Findings

None.

Status of the r1 findings:

- **F-01 (fixed).** Coverage is now `pick-list.component.spec.ts:1488` and the two cases after it. Three cases check that select-all is unavailable: when the pick-list is `disabled`, when every option is disabled, and when a filter hides every option. The filter case first asserts the control is available before filtering. Each case asserts `aria-disabled="true"`, `tabIndex === -1`, that a click and a Space both leave the selection empty, and `aria-checked="false"`.
- **F-02 (fixed).** Coverage now includes:
  - The `disabled` context field: `pick-list.component.spec.ts:1532` checks `Apple:on`, `Banana:off` and `Date:on`.
  - `#targetFilter`: line 1563 checks the query, `filter('fi')`, `reset()`, the `targetFilter` emission `{ query: 'fi', value: [fig] }`, that the source list is unaffected, and that only the source keeps a built-in box.
  - `#emptyTarget` and `#emptyFilterSource`: line 1584.
  - All eight icon templates: line 1622 maps each template to exactly one icon span on each of the 12 buttons, looked up by accessible name, with no `med-icon` left. That covers both reorder columns and the transfer column.
- **F-03 (fixed).** Coverage now includes:
  - Checkbox: `e2e/site/pick-list-docs.spec.ts:61` adds the clear step (`aria-checked="false"` and every option `aria-selected="false"`), the `mixed` state after one row click, and re-selecting to `true`.
  - Meta key: lines 81–97 add a plain click followed by a Shift-click. Options 1–3 end up selected and option 0 does not, which follows the anchor semantics of `selectRangeTo`.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `SEL-032` | `e2e/site/pick-list-docs.spec.ts:16` (SEL-032.S1), extended at lines 61 and 81 for the select-all clear, the mixed state and the Shift range; T002 red, T006 and T007 green | met |
| `SEL-033` | `pick-list.component.spec.ts:1132`, `:1153`, `:1166` (S1–S3), plus the unavailable cases at `:1488` and the two after it; T001 red, T003 and T007 green | met |
| `SEL-034` | Carried from r1: `pick-list.component.spec.ts:1207`, `:1228`, `:1239` (S1–S3); T001 red, T003 green; the implementation is unchanged since r1 | met |
| `SEL-035` | `pick-list.component.spec.ts:1307`, `:1317`, `:1328`, `:1335` (S1–S4), plus the `disabled` context case at `:1532`; T001 red, T004 and T007 green | met |
| `SEL-036` | `pick-list.component.spec.ts:1400`, `:1419`, `:1434` (S1–S3), plus `:1563`, `:1584` and `:1622`; T001 red, T005 and T007 green | met |
