# Review: enhance-virtual-scroller-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 1 · minor 2
**Reviewer:** reviewer agent
**Date:** 2026-11-30

## Summary

All six requirements are implemented. Every scenario has a test that asserts its Given and Then clauses, TDD evidence is complete, and the one spec file flagged for weakening only renamed and tagged the existing DAT-018.S1 test. Its body is unchanged. The most important finding is F-01: the plan commits to excluding templates that are anchored inside rendered rows, but no test covers that exclusion. A mutation removing `host.contains(anchor)` survives, and this is the same class of defect that shipped in PickList (fixed in 25e9d5e). The two behaviors added outside the plan (`markForCheck()` on each range emission, and the horizontal flex layout) trace to DAT-018, DAT-087 and DAT-088, so they are not scope creep. The plan text now contradicts them, though (F-02).

## Findings

### F-01 [major] The exclusion of templates nested inside rendered rows has no test

**Where:** `projects/medra/ui/src/lib/virtual-scroller/virtual-scroller.component.ts:198` · DAT-088, T001
**Problem:** `itemTemplate` drops every projected `TemplateRef` whose anchor lies inside the host (`!host.contains(anchor)`). The plan Summary requires this ("whose anchor is neither a named template nor inside the host's rendered rows"). The implementer's mutation check shows that deleting the condition leaves the suite green. The branch is reachable. `contentChildren(TemplateRef, { descendants: true })` also returns templates from embedded views stamped from projected templates, such as a `*ngIf` inside a row. Those results sit right after their declaring template. If `#loadingItem` contains a `*ngIf` and comes before the unnamed item template, the nested `*ngIf` template is ordered ahead of the unnamed template as soon as a placeholder row renders. Without the guard it would become the item template, so loaded rows would render the wrong content, which violates DAT-088. PickList shipped exactly this bug (commit 25e9d5e) and now has a regression test for it (`pick-list.component.spec.ts:1672-1676`).
**Fix:** Add an untagged test to the `item templates` describe block in `virtual-scroller.component.spec.ts`. The host imports `NgIf` and projects `<ng-template #loadingItem let-i="index"><span *ngIf="true">Loading row {{ i }}</span></ng-template>` followed by an unnamed `<ng-template let-item>item {{ item }}</ng-template>`, with items `['A', null, 'C']`. Assert the rows read `['item A', 'Loading row 1', 'item C']` after `settle`, and again after a second `settle` once the placeholder row has stamped its `*ngIf`. Confirm the test fails with `&& !host.contains(anchor)` removed.

### F-02 [minor] The plan does not record the two behaviors added during implementation and now contradicts them

**Where:** `projects/medra/ui/src/lib/virtual-scroller/virtual-scroller.component.ts:205-215`, `:231`, `:238-251`; `docs/changes/enhance-virtual-scroller-parity/plan.md` (Summary, Constitution Check row II) · DAT-018, DAT-088
**Problem:** Three additions are justified by the spec but missing from the plan:
- **`markForCheck()`:** on each `renderedRangeStream` emission. Without it, rows do not render in the zoneless OnPush view (Article I).
- **The item-count effect:** re-runs `requestRows` on the last range. DAT-018.S2 requires this, since the second `lazyLoad` must fire after an append that leaves the range unchanged.
- **The horizontal layout classes:** `viewportClass` and `itemClass`. DAT-018 requires this ("`orientation` `horizontal` SHALL scroll horizontally"), and it is verified in a real browser by the `y` alignment check in `e2e/site/virtual-scroller-docs.spec.ts:674`.

The plan contradicts these in two places. Its Summary says the append-style path "is unchanged", and the Article II note says there is "No new styled element in the library", but rows now carry `h-full shrink-0` and the viewport carries arbitrary-variant classes. The changeset already discloses all three behaviors to consumers. The plan is the only record that is out of date.
**Fix:** Record these in `plan.md` before archive. Add a decision (for example D-04, "Rendered-range changes mark the view for check; a new item count re-checks the last range") and amend the Article II note to name the horizontal row and wrapper layout classes. No code change is needed.

### F-03 [minor] The "item template only" half of the DAT-088.S2 test cannot tell an item-template row from an empty row

**Where:** `projects/medra/ui/src/lib/virtual-scroller/virtual-scroller.component.spec.ts:379`, `:400` · DAT-088.S2
**Problem:** The scenario's And clause says "the same items with only the `#item` template render four rows with the item template". The `#item` template prints only `{{ item }}`, so the `null` and `undefined` rows print `''`. The assertion `['A', '', 'C', '']` would also pass if those rows rendered with no template at all (for example, if `templateFor` returned `null`). Article XI requires each Then clause to be asserted.
**Fix:** Have the `#item` template print a marker, for example `item {{ item }}`. Assert `['item A', 'item', 'item C', 'item']` for the plain fixture and update the first expectation to match (`['item A', 'Loading row 1', 'item C', 'Loading row 3']`). Editing the locked test file needs `--allow-test-edit --reason`.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `DAT-018` | `virtual-scroller.component.spec.ts:93` (DAT-018.S1, body unchanged, only renamed and tagged), `:210` (DAT-018.S2, `lazy` and threshold unset, asserts first `3` then `4`); T005 green; horizontal layout checked by the E2E at `e2e/site/virtual-scroller-docs.spec.ts:666-674` | met |
| `DAT-087` | `virtual-scroller.component.spec.ts:250` (S1, defaults unset, range 500–503, role, tabindex, set size and positions), `:289` (S2, both viewports, absent attributes asserted), `:326` (S3, trailing `listitem`, spinner labels "Fetching rows" and "Loading"); T003 green | met |
| `DAT-088` | `virtual-scroller.component.spec.ts:360` (S1, exact row strings), `:392` (S2, see F-03); untagged nested-wrapper, `#item`-wins and falsy-item tests; T004 green. The in-row exclusion is untested (F-01) | met |
| `DAT-089` | `virtual-scroller.component.spec.ts:498` (S1, full call list after the third range), `:512` (S2, exact call list, `step` unset), `:527` (S3, no call after the same-length replace, `{0,20}` after the 50-item change); T005 green | met |
| `DAT-090` | `e2e/site/virtual-scroller-docs.spec.ts:22` covers all seven `EXAMPLES` sections, TOC links, prose and code counts, each demo behavior and zero console or hydration errors; `virtual-scroller.page.ts:34-42`; T006 green after `npm run build:site` | met |
