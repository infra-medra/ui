# Review: enhance-image-compare-parity — verify

**Stage:** verify
**Verdict:** fail
**Counts:** critical 1 · major 0 · minor 4
**Reviewer:** reviewer agent
**Date:** 2026-12-03

## Summary

The component rewrite implements every clause of the CNT-021 delta, and the new unit spec covers S1–S10 with real assertions. The existing spec is unchanged, the suite is green and T001/T002 carry red evidence before their green tasks. The verdict is `fail` because one Then clause of CNT-111.S1, "shows a visible focus ring", is asserted vacuously in the locked E2E. `getComputedStyle(handle).boxShadow` contains `0px 0px 0px` whether or not the ring is drawn, so the clause has no compliance evidence (Article XI). The remaining findings are minor: touch behavior, a plan/demo drift, and Given clauses or wording.

## Findings

### F-01 [critical] The E2E focus-ring assertion passes without a ring

**Where:** `e2e/site/image-compare-docs.spec.ts:78-80` · CNT-111.S1, T002, Article XI
**Problem:** The test polls `getComputedStyle(basicHandle).boxShadow` and expects it to contain `'0px 0px 0px'`. The built CSS shows why this can never fail. `.shadow-overlay-md` sets `box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)`. Each `--tw-*` layer is registered with `@property … initial-value: 0 0 #0000` (`dist/showcase/styles.css`). An unfocused handle therefore computes to `rgba(0, 0, 0, 0) 0px 0px 0px 0px, … (x4), rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, …`, and that string already contains `0px 0px 0px`. A missing, untyped or broken ring rule (the exact bug this change fixes) would still pass. The scenario's Then clause "focuses its handle, which shows a visible focus ring" has no real-browser evidence. The unit test CNT-021.S5 only proves that the class string is present. The test file is locked, so changing it needs the user's explicit authorization.
**Fix:** With user authorization (`medra task done T002 … --allow-test-edit --reason "focus-ring assertion was vacuous"`, or the CLI's equivalent re-lock), replace lines 78-80 with a check that tells a ring from no ring. Only the ring layer has a non-zero spread: `--focus-ring-width` (1px) + `--tw-ring-offset-width` (0). The shadow layers are `0px 10px 15px -3px` and `0px 4px 6px -4px`. Add a negative baseline so the check is shown to be able to fail:

```ts
const ringLayer = / 0px 0px 0px 1px/;
// Baseline: without focus the handle has no ring layer.
expect(await basicHandle.evaluate((el) => { (el as HTMLElement).blur(); return getComputedStyle(el).boxShadow; }))
  .not.toMatch(ringLayer);
// ...existing drag, toBeFocused and ArrowRight steps...
await expect.poll(() => basicHandle.evaluate((el) => el.matches(':focus-visible'))).toBe(true);
await expect.poll(() => basicHandle.evaluate((el) => getComputedStyle(el).boxShadow)).toMatch(ringLayer);
```

Put the baseline before the drag. Keep the ring check after the `ArrowRight` press. Chromium does not match `:focus-visible` on a script focus that follows a mouse press, so the ring is expected only once a key is pressed on the focused handle. The `:focus-visible` assertion pins this down. If it fails, the scenario wording ("focuses its handle, which shows a visible focus ring") must be clarified at the gate rather than the test loosened.

### F-02 [minor] A vertical touch scroll that starts on the image jumps the divider and focuses the handle

**Where:** `projects/medra/ui/src/lib/image-compare/image-compare.component.ts` `onPointerDown` · CNT-021
**Problem:** With `touch-pan-y`, the browser fires `pointerdown` before it decides to pan. `onPointerDown` immediately calls `commitFromPointer` and `handle.focus()`. The browser then starts the vertical scroll and fires `pointercancel`, which ends the drag correctly. Even so, each vertical swipe that begins on the image moves the divider to the finger's x position and moves focus. The page does scroll as the delta requires, but the component changes state on a gesture that was not a click.
**Fix:** For `event.pointerType === 'touch'`, set `dragging` but defer the commit and the focus to the first `pointermove` or to a `pointerup` that arrives without a `pointercancel`. Keep the immediate commit for mouse and pen. Add a unit case: pointerdown (touch) → pointercancel leaves `position` unchanged.

### F-03 [minor] The Responsive demo inverts the layout the plan describes

**Where:** `projects/site/src/app/pages/docs/components/demos/image-compare-responsive.demo.html:6`; `docs/changes/enhance-image-compare-parity/plan.md` (Summary, Docs, "Responsive") · CNT-111
**Problem:** The plan says "full width on small screens and a fixed width from the `sm` breakpoint". The demo is `h-48 w-64 … md:h-72 md:w-full`, which is fixed and small on narrow screens and full width from `md`. The prose (`image-compare-responsive.txt`) matches the demo, and the demo satisfies CNT-111.S1. The approved plan and the shipped docs disagree.
**Fix:** Record the deviation in the plan's Summary (Docs, "Responsive") before archive. Keep the demo: the planned layout (full width below `sm`, fixed from `sm`) would make the demo wider at 600px than at 1280px, which contradicts CNT-111.S1's "narrower on a 600px-wide viewport".

### F-04 [minor] Two unit tests set the Given "a focused handle" without asserting it

**Where:** `projects/medra/ui/src/lib/image-compare/image-compare-parity.spec.ts:123`, `:246` · CNT-021.S2, CNT-021.S10, Article XI
**Problem:** Both tests call `slider.focus()` and never check `document.activeElement`. If the handle stopped being focusable, the keydown dispatched directly on the element would still pass. Article XI asks for each Given clause to be asserted. The risk is low, because CNT-021.S9 asserts `tabIndex` 0 separately.
**Fix:** With authorization for the locked file, add `expect(document.activeElement).toBe(slider);` after each `slider.focus()`.

### F-05 [minor] Changeset and Accessibility prose wording

**Where:** `.changeset/image-compare-parity.md:5`; `projects/site/src/content/docs/image-compare-accessibility.txt:4-5` · CNT-021, CNT-111
**Problem:** The changeset says vertical scrolling over the component "scrolls the page again", which implies it once worked. The released host was `touch-none`, so it never did. The Accessibility prose lists only ArrowLeft/ArrowRight, but the component (and its TSDoc) also handle ArrowDown/ArrowUp.
**Fix:** Drop "again" from the changeset (for example "…vertical scrolling over the component now scrolls the page"). In the prose, write "ArrowLeft/ArrowDown and ArrowRight/ArrowUp move it by `step`".

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `CNT-021` | `image-compare-parity.spec.ts:113-256` (S1–S10, each Then asserted; F-04 is a Given-only gap); T001 red evidence, T003 green (`npx jest projects/medra/ui/src/lib/image-compare && npm run build:ui` exit 0); `image-compare.component.spec.ts` unchanged against 7d0fe1b. Code: templates with synonyms (`contentChild` before→left, after→right), optional sources, `touch-pan-y`, `setPointerCapture?.`, `pointercancel`→`onPointerUp`, `focus({ preventScroll: true })`, per-instance `med-image-compare-desc-<n>` id (the library-wide module-counter pattern; ids are client-recomputed on hydration and both `[id]` and `aria-describedby` bind the same field, so they stay consistent), `aria-valuetext`, handle `tabIndex` -1 when disabled, host `[attr.tabindex]` null, typed ring without offset plus a `dark:` color. | met |
| `CNT-111` | `e2e/site/image-compare-docs.spec.ts:29-120`; T002 red, T004 green. The TOC, prose, demo and code-block structure, the drag, focus and arrow keys, the Templates labels, the Controlled buttons and value, Disabled (drag ignored, `tabindex` -1), Accessibility (name from the figcaption, description from the alts) and Responsive width are all asserted. The "visible focus ring" clause is asserted vacuously (F-01). Templates label contrast: white on `surface-950/75` over the lightest wall (`#fde68a`) is about 10:1, which passes. | partial |
