# Review: enhance-splitter-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 0 · minor 1
**Reviewer:** reviewer agent
**Date:** 2026-12-02

## Summary

All six round 1 findings (r1 F-01–F-06) are fixed. Each fix is pinned by a T009 case in `splitter-review.spec.ts`: red evidence recorded, green at T010, suite green at 19:35 after T010. The locked CNT-010–012 specs are byte-identical to their T001–T003 hashes. The edit to the locked E2E file is confined to the Stateful block. The CLI tags that edit as "weakening" only because the `expect(errors)` line moved; the assertion itself is unchanged. The clamp change leaves in-limit min/max behavior unchanged. One minor documentation gap remains: the changeset and one TSDoc line do not describe the new public panel `id` input or the "only when changed" semantics of `resizeMove`.

## Round 1 findings — verification

| r1 | Fix in the code | Test | Result |
|---|---|---|---|
| F-01 | `splitter.component.ts:259-269`: `next` is compared element by element with `resolvedSizes()`, and the `clampedDelta === 0` early return is gone | `splitter-review.spec.ts`: "moves held past a limit…" (one `resizeMove` for three pinned moves), "a drag back to its start pixel…" (`[60,40]` then `[50,50]`) | fixed |
| F-02 | `e2e/site/splitter-docs.spec.ts:151-161`: starts at `40`, `expect(saved).not.toBe(40)`, and `expect(errors)` after the reload | The file equals the T004/T010 snapshot. Line arithmetic against r1 (161 → 163 lines: −2 for the moved errors line and its blank, +2 Stateful asserts, +2 for the errors line and its blank after the reload) matches an edit confined to that block | fixed |
| F-03 | `:308-321`: returns early when `takeable === 0`, keeps the `collapsedSizes` entry, and deletes it and emits only after a real restore | "restoring a collapsed panel with no room…" (stays `[0,100]`, single `collapsed: true`) | fixed |
| F-04 | `splitter-panel.component.ts:26,39`: `id = input(generated)` bound to the host `[id]`. The splitter pushes `panels[i].id()` into `aria-controls` (`:181`) | "keeps an id the consumer sets…" (`nav-panel` on both the panel and `aria-controls`) | fixed |
| F-05 | `:46-49`: the `toStep` transform turns NaN, ±Infinity, 0 and negative values into 1 | `it.each([0, -5, NaN])` gives `[51,49]` | fixed |
| F-06 | `:255-256`: the lower bound is capped at 0 and the upper bound floored at 0, so a panel below its `minSize` is not pushed back in the other direction | "Home next to a collapsed panel does not grow it" (stays `[0,100]`) | fixed |

**Regression check on the clamp change:** when both panels are within their limits, `beforeMin - before <= 0` and `after - afterMax <= 0`, so `Math.min(0, max(...))` returns the old lower bound unchanged. The same holds for the upper bound. Normal min/max clamping is therefore unchanged. CNT-010.S3, CNT-011.S5 (`[20,80]` and `[90,10]`) and `splitter.component.spec.ts` still pass in the green suite. The only behavior change is for a panel already outside its limits: a move away from its limit is now a no-op instead of snapping it back. This is the intended F-06 behavior. End still grows a collapsed panel, which matches "move to the largest allowed size".

**`splitter.component.spec.ts`:** the diff against `9aa8ce6` is still exactly the two flipped `aria-orientation` expectations plus the `it` title.

## Findings

### F-01 [minor] The changeset and `applyDelta` TSDoc do not describe the round 2 semantics

**Where:** `.changeset/splitter-parity.md:5`; `projects/medra/ui/src/lib/splitter/splitter.component.ts:244` · REQ CNT-011, CNT-012
**Problem:** T010 added a public `id` input on `SplitterPanelComponent`. It now appears in the generated API table (`content/api/splitter.json:115`). The changeset still says only "Each panel now has an `id`". It also says `resizeMove` "emits the sizes on every drag move and key step", while CNT-012 and the shipped code emit only when the sizes change. The TSDoc of `applyDelta` still says the delta is "clamped so neither crosses its own `minSize`/`maxSize`", which is no longer true for a panel already outside its limits: the new bounds never cross 0.
**Fix:** Change the changeset to: "Each panel has an `id` (settable with the new `id` input, generated otherwise), referenced by…". Also change the `resizeMove` wording in the changeset to "…on every drag move and key step that changes them". Update the `applyDelta` TSDoc to add "; a panel already outside its limits is never pushed further out, nor snapped back by a move away from its limit".

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `CNT-010` | `medra coverage`: S1–S5 at `splitter-layout.spec.ts:95-147`. The file hash equals T001's lock. A drag back to its start now restores the start sizes (T009 case). T001 red, T006/T010 green | met |
| `CNT-011` | `medra coverage`: S1–S6 at `splitter-keyboard.spec.ts:108-174`. The file hash equals T002's lock. A consumer `id` feeds `aria-controls`, and the `step` fallback is covered (T009 cases). T002 red, T005/T010 green | met |
| `CNT-012` | `medra coverage`: S1–S5 at `splitter-events.spec.ts:104-154`. The file hash equals T003's lock. "Emits only when the sizes change" now holds and is pinned by the T009 cases, and a restore with no room emits nothing. T003/T009 red, T007/T010 green | met |
| `CNT-106` | `medra coverage`: `e2e/site/splitter-docs.spec.ts:34`. Stateful now proves a real drag survives the reload, and console and hydration errors are checked after the reload. T004 red, T008/T010 green | met |
