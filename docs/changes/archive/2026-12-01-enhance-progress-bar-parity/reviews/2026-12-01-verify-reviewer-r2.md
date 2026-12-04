# Review: enhance-progress-bar-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 0 · minor 1
**Reviewer:** reviewer agent
**Date:** 2026-12-01

## Summary

All five round-1 findings are fixed, and both requirements stay met. T005 is new, has a red checkpoint, and adds tests only. The suite is green.

I recomputed the new inside-label pairs from the Tailwind oklch tokens.
- **Light mode:** `surface-950` text on `primary` is 8.32:1, `info` 7.43:1, `success` 9.07:1, `warn` 9.40:1, `help` 4.90:1 and `danger` 5.28:1. White on `secondary` is 4.77:1 and on `contrast` 20.2:1.
- **Dark mode:** every pair is 6.88:1 or higher, as measured in r1.

So the AA claim holds for the default palette. The one remaining minor finding: the changeset and the Basic prose state that claim without saying it depends on the default palette, while the styles TSDoc does say so.

## Round-1 findings

| r1 finding | Status | Evidence |
|---|---|---|
| F-01 Fill not proportional at low values | fixed | `progress-bar.component.ts`: `determinateFillClass` no longer has `px-2`, and `insideLabelClass` has `truncate px-2`. `progress-bar-inside.spec.ts` asserts the fill has no padding class and the label has `px-2`. The clipping is documented in the TSDoc and in the Basic and Accessibility prose. |
| F-02 Contrast guidance understated | fixed | The label is now dark on the mid-tone fills (`PROGRESS_BAR_INSIDE_TEXT_CLASS` in `progress-bar.styles.ts`). Every pair computes to 4.5:1 or more; the ratios are in the Summary. |
| F-03 Color prose and demo | fixed | `progress-bar-color.txt` says the label keeps its severity's color and points to `valueClass`. The demo sets `valueClass="text-white"`: 5.70:1 on `#7c3aed` in both modes. |
| F-04 Text-class comment and location | fixed | The map is the exported `PROGRESS_BAR_INSIDE_TEXT_CLASS` in `progress-bar.styles.ts`, re-exported through `public-api.ts:58`. Its TSDoc names the `secondary` and `contrast` exceptions and the `color` case. The plan Summary and the public-surface checklist are updated. |
| F-05 Accessibility prose | fixed | `progress-bar-accessibility.txt` now limits `aria-valuenow` to determinate mode and recommends the below position. |

## Findings

### F-01 [minor] The AA claim in the changeset and the Basic prose holds only for the default palette

**Where:** `.changeset/progress-bar-parity.md:5`, `projects/site/src/content/docs/progress-bar-basic.txt:3-4`, `projects/medra/ui/src/lib/progress-bar/progress-bar.component.ts` (class TSDoc, "meets WCAG AA on every built-in fill") · FBK-011
**Problem:** The changeset says `PROGRESS_BAR_INSIDE_TEXT_CLASS` "meets WCAG AA on every built-in fill". The Basic prose says the label "meets WCAG AA contrast on every severity", and the class TSDoc makes the same unqualified claim. The ratios depend on the token values: `--color-brand-*` maps to teal and the severity tokens map to Tailwind palettes in `tailwind-theme-medraui.css`, and both can be redefined. The margin is thin for some pairs: `help` is 4.90:1 and `secondary` is 4.77:1. A consumer who remaps `brand` or `help` to a darker hue keeps `text-surface-950` and can fall below 4.5:1. The styles TSDoc already qualifies the claim ("with the theme's default palette"); the changeset and the class TSDoc, which consumers read, do not.
**Fix:** Add "with the default theme palette" to the changeset sentence and to the class TSDoc. Optionally add to the Basic prose: "if you remap the severity colors, check the contrast or set the label color through `valueClass`".

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `FBK-011` | S1–S7 in `projects/medra/ui/src/lib/progress-bar/progress-bar-parity.spec.ts:79-141` (carried from r1). New in this round: `progress-bar-inside.spec.ts`, which checks the padding placement and the per-severity label class. T005 red, T006 green. | met |
| `FBK-018` | S1 in `e2e/site/progress-bar-docs.spec.ts:18-19` (carried from r1). The progress-bar E2E is green after T006. | met |
