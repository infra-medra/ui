# Review: enhance-splitter-parity — verify

**Stage:** verify
**Verdict:** fail
**Counts:** critical 1 · major 1 · minor 4
**Reviewer:** reviewer agent
**Date:** 2026-12-02

## Summary

All 17 scenarios have tagged, conforming tests and the suite is green, but CNT-012 is only partially met: `applyDelta` decides "changed" by comparing the clamped delta with the drag's start sizes rather than with the current sizes, so `resizeMove` re-emits identical sizes on every pointer move while a drag is pinned at a min/max limit, and a drag that returns exactly to its start pixel neither restores the start sizes nor emits. The CNT-106 E2E also proves the Stateful demo vacuously, because it never asserts that the drag changed the size before the reload. The rest checks out: the `splitter.component.spec.ts` diff is exactly the two flipped `aria-orientation` expectations plus the matching `it` title, the prettier rewraps are formatting only, Home/End clamp against both panels, `panelCollapse` fires in both directions, a disabled splitter blocks keys, drag and double-click, nested `aria-controls` resolve per level, the change is SSR-safe, and demo text contrast passes AA in light and dark.

## Findings

### F-01 [critical] `resizeMove` emits when nothing changes, and a drag back to its start is ignored

**Where:** `projects/medra/ui/src/lib/splitter/splitter.component.ts:257-264` (`applyDelta`), reached from `continueResize` at `:201` · REQ CNT-012 (also CNT-010 drag tracking)
**Problem:** CNT-012 says the splitter SHALL emit `resizeMove` "on every drag move and arrow-key step that changes them". `continueResize` always calls `applyDelta(drag.gutterIndex, drag.startSizes, deltaPercent)`, and `applyDelta` only skips when `clampedDelta === 0`, which is relative to the **start** sizes, not the current ones. This causes two defects:
1. When the drag goes past a limit, every further `pointermove` clamps to the same non-zero bound. `applyDelta` then calls `this.sizes.set(next)` with a new array equal to the current sizes and emits `resizeMove` with the same values on each move. The same happens for a cross-axis-only move, such as vertical jitter in a horizontal splitter. Dragging the "Min and max" demo past 20% therefore fires a stream of identical `resizeMove` events and `sizesChange` emissions.
2. If the pointer goes back to its exact start position during the drag, `deltaPx` is 0, so `clampedDelta === 0` returns early. The sizes stay at the last moved value even though the pointer is back where it started, and no `resizeMove` reports the reverted sizes.
CNT-012.S4 only uses two distinct, unclamped moves, so the suite does not catch either case.
**Fix:** In `applyDelta`, compute `next` from `baseSizes` and `clampedDelta`, then return without setting or emitting only when `next` equals `this.resolvedSizes()` element by element. Remove the `clampedDelta === 0` early return so a move back to the start restores `startSizes`. Add regression tests for (a) two moves past `minSize` producing a single `resizeMove`, and (b) a move out and back to the start pixel restoring `[50, 50]` and emitting it. `splitter-events.spec.ts` is locked, so either add them there with `medra task done … --allow-test-edit --reason` after the user authorizes it, or add them as untagged cases in the unlocked `splitter.component.spec.ts`.

### F-02 [major] The E2E Stateful check passes even when the drag does nothing

**Where:** `e2e/site/splitter-docs.spec.ts:152-159` (and `:149`) · REQ CNT-106 (CNT-106.S1, "Stateful keeps a dragged size after a reload")
**Problem:** The test reads `saved` after `drag(...)` and, after the reload, asserts `aria-valuenow == saved`. It never asserts that `saved` differs from the demo's initial `40`. If the drag fails to move the gutter, for example because it is off-screen or blocked by an overlay, the test still passes, so the "dragged size" Then clause is not actually asserted (constitution Article XI). Separately, `expect(errors).toEqual([])` runs before the reload, so console errors and hydration errors from the reloaded page are never checked.
**Fix:** After the drag, add `expect(saved).toBeGreaterThan(40)`. Move `expect(errors).toEqual([])` to after the post-reload assertion. The listeners stay attached across `page.reload`. The file is locked, so make this edit with an authorized `--allow-test-edit`.

### F-03 [minor] Restore reports `collapsed: false` while the panel stays at 0%

**Where:** `projects/medra/ui/src/lib/splitter/splitter.component.ts:300-306` · REQ CNT-012
**Problem:** On restore, `takeable` is clamped by the neighbor's `minSize`. When the neighbor has no room (for example `sizes[neighbor] - neighborMin <= 0`), or when the panel reached 0% without a stored size and has `minSize` 0, `takeable` is 0. The panel stays collapsed, yet `panelCollapse` emits `{ collapsed: false }` and `collapsedSizes` is cleared. Consumers such as the Collapsible demo's status line then report the wrong state.
**Fix:** Emit `{ index: panelIndex, collapsed: takeable === 0 }`, or skip the size update and the emit when `takeable === 0`, and keep the `collapsedSizes` entry in that case.

### F-04 [minor] A panel's generated `id` overrides a consumer-supplied `id`

**Where:** `projects/medra/ui/src/lib/splitter/splitter-panel.component.ts:26,39` · REQ CNT-011 (`aria-controls`)
**Problem:** The host binding `'[id]': 'panelId'` always writes `med-splitter-panel-N`. A consumer who writes `<med-splitter-panel id="sidebar">` loses that id, which breaks their anchors and selectors without any notice. Before this change the panel had no `id` binding, so this is a regression. If a consumer instead binds `[id]`, the gutter's `aria-controls` (fed from `panelId`) no longer matches the panel's real `id`.
**Fix:** Expose `readonly id = input<string>(\`med-splitter-panel-${nextPanelId++}\`)`, bind the host `[id]` to it, and have the splitter push `panels[i].id()` into `gutter.controls`. Alternatively, document in the panel TSDoc that the `id` is owned by the component.

### F-05 [minor] `step` is not guarded against NaN, zero or negative values

**Where:** `projects/medra/ui/src/lib/splitter/splitter.component.ts:226` (`stepResize`), input at `:111` · REQ CNT-011
**Problem:** `numberAttribute` turns `step="abc"` or an `undefined` binding into `NaN`. `deltaPercent * NaN` then passes through `Math.max`/`Math.min` as `NaN`, and `NaN !== 0`, so the sizes become `[NaN, NaN]`, which leaves broken `flex` values and `aria-valuenow="NaN"`. A negative `step` reverses the arrow keys.
**Fix:** In `stepResize`, use `const step = this.step(); const safe = Number.isFinite(step) && step > 0 ? step : 1;`, or apply the same guard in the input transform.

### F-06 [minor] Home on a gutter beside a collapsed panel grows that panel to `minSize`

**Where:** `projects/medra/ui/src/lib/splitter/splitter.component.ts:235` with `applyDelta` bounds · REQ CNT-011
**Problem:** After a collapse, the preceding panel is at 0%, below its `minSize`. `deltaLowerBound = beforeMin - before` is then positive, so Home's `-100` clamps to `+minSize` and the panel grows to its `minSize`. Home is the key meant to shrink. `collapsedSizes` still holds the pre-collapse size, so the next double-click collapses the panel again instead of restoring it. The arrow keys already behaved this way before this change; Home is new surface with the same behavior.
**Fix:** In `jumpResize` and `stepResize`, return early when the move would grow a panel that is below its `minSize` in the opposite direction from the key. Alternatively, delete the panel's `collapsedSizes` entry whenever `applyDelta` moves it off 0%. Add a test for whichever behavior you choose.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `CNT-010` | `medra coverage`: S1–S5 in `splitter-layout.spec.ts:95-147`. The tests assert each Given/Then, including nested `aria-controls` per level and the outer sizes unchanged after the inner ArrowDown. T001 red, T006 green. The nesting TSDoc replaces the scope cut. Drag-to-start revert defect tracked in F-01 | met |
| `CNT-011` | `medra coverage`: S1–S6 in `splitter-keyboard.spec.ts:108-174`. S1 leaves `step` unset. S5 asserts `[55,45]` → `[20,80]` → `[90,10]`, and Home/End clamp against both panels' min and max in `applyDelta`. S6 covers keys, drag and double-click on a disabled splitter through `isDisabled`. The `splitter.component.spec.ts` diff is exactly the two flipped expectations plus the `it` title. T002 red, T005 green | met |
| `CNT-012` | `medra coverage`: S1–S5 in `splitter-events.spec.ts:104-154`. The tests pass, and `panelCollapse` fires in both directions at `:294`/`:306`. However, the normative "on every drag move … that changes them" is violated when a drag is pinned at a limit or returns to its start (F-01). T003 red, T007 green | partial |
| `CNT-106` | `medra coverage`: `e2e/site/splitter-docs.spec.ts:34`. All nine sections, the table of contents, prose, demos and code blocks, and each behavior are covered, but the Stateful assertion is vacuous (F-02). Demo text contrast passes AA: slate-500 on slate-50 4.55, zinc-500 on zinc-50 4.62, slate-400 on slate-900 6.78. T004 red, T008 green | met |
