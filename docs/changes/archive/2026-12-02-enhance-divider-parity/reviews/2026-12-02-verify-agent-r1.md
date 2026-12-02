# Review: enhance-divider-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 1 · minor 2
**Reviewer:** reviewer agent
**Date:** 2026-12-02

## Summary

Both requirements are implemented as the deltas describe. Every scenario has a tagged test that asserts its Given and Then clauses, the locked test files match their red-checkpoint hashes, and the existing spec keeps all 10 cases. The Tailwind arbitrary classes compile to the intended `background-color`/`border-color` rules, including the `:where(.dark, .dark *)` variants (checked in `dist/showcase/styles.css`), and tailwind-merge keeps every class the wrapper and host need. The most important finding is about backward compatibility (F-01). Before this change, consumers recolored or thickened the line through host `class` overrides, which the proposal itself calls "the only way". Those overrides now do nothing, and nothing warns about it: the `minor` changeset says nothing, and an existing test still exercises that path.

## Findings

### F-01 [major] Host class overrides for line color and thickness stop working without a migration note

**Where:** `.changeset/divider-parity.md:5` · `projects/medra/ui/src/lib/divider/divider.component.ts:47-51,69-74` · `projects/medra/ui/src/lib/divider/divider.component.spec.ts:54-57` · CNT-009
**Problem:** Before this change the host element was the line, so a consumer could recolor or thicken it with classes like `class="bg-danger-500"`, `class="border-brand-500"` (dashed/dotted) or `class="h-0.5"`, and `mergeClasses` resolved the conflict in the consumer's favor. `proposal.md` (Why) confirms this was the only way to change the line color. Now the line is drawn by the two `aria-hidden` segments, so those classes land on a host that draws nothing:
- `bg-*` paints behind the segments, so it is invisible without content and fills behind the label with content.
- `border-*` color has no border width to apply to.
- `h-*` on a horizontal host makes the host taller, not the line thicker.

A published consumer's customization disappears silently under a `minor` bump. The changeset describes the new `--med-divider-color` but does not say that host color and thickness classes no longer reach the line. The existing case `merges a consumer class override` still passes `bg-danger-500` and asserts only that the host carries it. It passes, but it no longer proves what it was written for, and it reads as a supported recoloring path.
**Fix:** Add a migration sentence to `.changeset/divider-parity.md`. It should say that the host is no longer the line, that `bg-*`/`border-*` color classes on `med-divider` no longer recolor it (use `[--med-divider-color:…]` or `style="--med-divider-color: …"` instead), and that line-thickness classes on the host no longer apply. In `divider.component.spec.ts:54-57`, replace the override class with a host-level class that still makes sense, such as `my-4` or the `--med-divider-color` arbitrary property, so the existing case does not document a dead path. This is a test-data change in an unlocked file that the plan already allows to change.

### F-02 [minor] The E2E checks two CNT-107.S1 Then clauses only loosely

**Where:** `e2e/site/divider-docs.spec.ts:131,147-152` · CNT-107.S1
**Problem:**
- **Accessibility:** the clause "dividers with `role="separator"` and the `aria-orientation` of their orientation" is checked with `arrayContaining(['horizontal', 'vertical'])` across all separators in the demo. It does not tie each divider's attribute to the orientation it actually renders, so swapped values would still pass.
- **Content:** "a visible line on both sides" is checked only as `width > 0`. A transparent or zero-height segment would pass.

The spec is locked (T002), so this is recorded as an improvement, not a weakened test.
**Fix:** In a later change, or with `--allow-test-edit` if the user authorizes it, make two changes:
- For each accessibility separator, compare `aria-orientation` with its bounding box (height greater than width means `vertical`).
- For the content segments, also assert `height > 0` and a non-transparent background or a non-`none` border style.

### F-03 [minor] A dashed or dotted divider without content shows a dash-pattern seam where the segments meet

**Where:** `projects/medra/ui/src/lib/divider/divider.component.ts:47-51,86-89` · CNT-009.S1, CNT-009.S5
**Problem:** Without content, a `dashed` or `dotted` line is two `flex-1` bordered segments that touch in the middle. Each segment starts its own dash pattern, and browsers fit a whole number of dashes into each border, so the pattern can break where they meet: a doubled dash, or an uneven gap. The previous implementation drew one border, so the showcase's 24px vertical `dashed`/`dotted` dividers (`projects/showcase/src/app/app.html:1032-1034`) and the Type demo can now look slightly different. The delta's "one continuous line" still holds, so this is cosmetic.
**Fix:** Check it visually in the built site. If the seam is visible, collapse the empty case to one segment, for example:
- add `peer` to the content wrapper and `peer-empty:hidden` to the trailing segment, and
- unpin the leading segment when the wrapper is empty, through a host `has-[[data-content]:empty]` variant.

The other option is to accept it and note it in the TSDoc.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `CNT-009` | `divider-parity.spec.ts:100-192` (S1–S7, tagged, `medra coverage` 7/7; S1 binds no input, S4 leaves `align` unset); `divider.component.spec.ts` keeps its 10 cases with assertions moved to the segments; T001 red, T003 green evidence; `medra suite` green; compiled CSS confirms the `--med-divider-color` fallbacks in light and dark | met |
| `CNT-107` | `e2e/site/divider-docs.spec.ts:37-155` (S1, tagged); T002 red, T004 green evidence (`npm run build:site && npx playwright test … divider-docs.spec.ts` exit 0); page lists the six `example-*` sections with prose, demo and code block | met |
