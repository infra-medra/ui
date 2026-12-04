# Review: enhance-divider-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 1 · minor 1
**Reviewer:** reviewer agent
**Date:** 2026-12-02

## Summary

The three r1 findings are fixed:
- **F-01:** the changeset now has a migration sentence, and the `merges a consumer class override` case uses `my-4`.
- **F-02:** the new untagged `e2e/site/divider-review.spec.ts` matches each Accessibility divider's box to its `aria-orientation` and requires each Content segment to be at least 8px long. The locked docs E2E keeps its T002 hash.
- **F-03:** both arbitrary variants compile in the site and showcase builds: `[data-content]:empty+.…{display:none}` and `.…:has(+[data-content]:empty){flex:1}`. The `:has` selector's specificity (0,3,0) beats `flex-none` (0,1,0), so an empty divider with `align="start"` still spans the host. With content, `:empty` is false, so the start/end pinning is unchanged. The showcase's vertical dividers keep a 24px single segment.

One new major finding: the fix makes the rendered empty divider a single segment, but the CNT-009 delta still says its "two segments … both grow" (F-04).

## Findings

### F-04 [major] The CNT-009 delta still describes two growing segments for an empty divider

**Where:** `docs/changes/enhance-divider-parity/specs/content-containers/spec.md:22,29` · `projects/medra/ui/src/lib/divider/divider.component.ts:91-97` · CNT-009.S1, T006
**Problem:** T006, approved in the re-gated plan ("Review cases"), hides the trailing segment when the content wrapper is empty and lets the leading segment span the divider. The TSDoc was updated to say so. The delta was not:
- The requirement text says "the segments SHALL form one continuous line".
- CNT-009.S1 says "its two segments are solid filled lines that both grow".

In a real browser the trailing segment of an empty divider is now `display: none`, which `divider-review.spec.ts:24` asserts for the Type demo. The tagged unit test `divider-parity.spec.ts:100-119` still passes, because jsdom only sees the `flex-1` class on both segments. So the scenario, its tagged test and the shipped rendering no longer describe the same thing. At archive, the stale text would be merged into the living spec.
**Fix:**
- Update the CNT-009 delta to say that without content the wrapper and the trailing segment are hidden and the leading segment spans the divider as one line. Change S1's And clause to match, for example: "its leading segment is a solid filled line spanning the divider, and its content wrapper and trailing segment are hidden". Re-validate the delta and take it back through its gate.
- If S1's wording changes, align the tagged S1 test with it, for example by asserting that the trailing segment carries `[[data-content]:empty+&]:hidden` and the leading one `[&:has(+[data-content]:empty)]:flex-1`. The file is locked, so this needs the user's `--allow-test-edit` authorization.

### F-05 [minor] The migration sentence's "size classes" also covers the height classes the docs recommend

**Where:** `.changeset/divider-parity.md:5` · `projects/medra/ui/src/lib/divider/divider.component.ts:18-19` · CNT-009
**Problem:** The changeset says "`bg-*`, `border-*` or size classes on `med-divider` no longer restyle it". The TSDoc and `divider-vertical.txt` still tell consumers to give a vertical divider its length with a host class such as `h-6`. That still works: the host is `h-full`, `mergeClasses` swaps in `h-6`, and the leading segment grows to fill it. "Size classes" in the changeset therefore contradicts the guidance next to it. What no longer applies is the line's thickness (`h-0.5` on a horizontal divider, `w-0.5` on a vertical one).
**Fix:** Change "or size classes" to "or thickness classes (such as `h-0.5` on a horizontal divider)", so the divider's length set from the host stays clearly supported.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `CNT-009` | `divider-parity.spec.ts:100-192` (S1–S7, tagged, locked hash unchanged); `divider.component.spec.ts` (10 cases, override case now `my-4`); `divider-review.spec.ts:17-27` (empty dashed/dotted dividers are one spanning segment); T001/T005 red, T003/T006 green evidence; `medra suite` green; compiled variants confirmed in `projects/site/dist/client/assets/index-lV2gw3Yg.css` and `dist/showcase/styles.css`. Implementation meets the requirement statement; S1's wording is stale (F-04) | met |
| `CNT-107` | `e2e/site/divider-docs.spec.ts:37-155` (S1, tagged, locked hash unchanged); `divider-review.spec.ts:29-48` (Content segments at least 8px, Accessibility orientation matches the box); T002/T005 red, T004/T006 green evidence; the full-site E2E reported by the implementer: 438 passed, 1 known-flaky case that passed on rerun | met |
