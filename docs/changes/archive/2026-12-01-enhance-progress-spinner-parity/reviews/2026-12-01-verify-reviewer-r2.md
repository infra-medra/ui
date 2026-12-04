# Review: enhance-progress-spinner-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 0 · minor 1
**Reviewer:** reviewer agent
**Date:** 2026-12-01

## Summary

All five round-1 findings (F-01 to F-05) are fixed, and I checked each fix in Chromium. The determinate arc now has `butt` caps, so value 0 paints nothing and 96% still shows a gap. The centered value uses `fill-surface-900 dark:fill-surface-0`. Tailwind v4 generates both classes in the site build and in the library `styles.css`, and they resolve to slate-900 on light pages and white under `.dark`. The reduced-motion scenario now has a Playwright test. One new minor finding remains: the TSDoc calls the `butt` ends "square ends", which is the name of a different SVG cap.

## Findings

### F-01 [minor] The TSDoc calls the arc's `butt` ends "square ends"

**Where:** `projects/medra/ui/src/lib/progress-spinner/progress-spinner.component.ts:33-34` (class TSDoc, "The arc has square ends, so 0 paints nothing…") · FBK-012
**Problem:** The template sets `stroke-linecap="butt"` in determinate mode. SVG also has a `stroke-linecap="square"` value, which extends each dash by half the stroke width, just as `round` does. A square cap at value 0 would paint a square instead of nothing, and the ring would close early, which is the defect fixed in round 1. A reader who takes "square ends" as the cap name gets the wrong value, and the stated consequence ("0 paints nothing") does not follow from it.
**Fix:** Reword to "The arc has flat (`butt`) ends, so 0 paints nothing and the ring only closes at the maximum."

## Round-1 findings

| r1 finding | Status | Evidence |
|---|---|---|
| F-01 Round caps (a dot at 0, the ring closed from about 96%) | fixed | `component.ts:77` `[attr.stroke-linecap]="determinate() ? 'butt' : 'round'"`; `progress-spinner-render.spec.ts:35-45`. In Chromium, a `butt` arc with dash `0 C` paints nothing, and at 0.96 C a gap is visible at the top. |
| F-02 Contrast of the centered value | fixed | `component.ts:87` `class="fill-surface-900 dark:fill-surface-0"` with no `fill="currentColor"`; `progress-spinner-render.spec.ts:47-53`. The site CSS `index-CnT23zbJ.css`, built at 14:24, after the component change at 14:20, contains `.fill-surface-900{fill:var(--color-surface-900)}` and `.dark\:fill-surface-0:where(.dark,.dark *){fill:var(--color-surface-0)}`. The library `styles.css` (rebuilt to `/tmp`) contains the same rules. In Chromium the computed fill is `oklch(0.208 0.042 265.755)` (slate-900, about 17:1 on white) and `rgb(255,255,255)` under `.dark`. |
| F-03 S8 without a real-browser check | fixed | `e2e/site/progress-spinner-motion.spec.ts:7-19` expects 1s and 0.5s, then 3s and 1.5s with `reducedMotion: 'reduce'`, and that the animation is still running; T006 is green. |
| F-04 `showValue` at small sizes | fixed | TSDoc (`component.ts:35-36`) and `progress-spinner-determinate.txt:3-4` state that the value needs `lg` or a larger size class. |
| F-05 Promise of an announcement | fixed | `progress-spinner-basic.txt` and `progress-spinner-accessibility.txt` no longer promise an announcement and recommend visible text. |

The other new claims match the code:
- Changeset: "in a neutral color, readable from `lg` up".
- Accessibility prose: "is not reliably announced".
- Plan, "Value text": `surface-900`/`surface-0`, which meets AA on the page background.

The earlier failure of SITE-013.S2 in `component-page.spec.ts`, which passed on rerun, is outside the files of this change and is not counted here.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `FBK-012` | `progress-spinner-parity.spec.ts` S1–S8; `progress-spinner-render.spec.ts` (T005 red, T006 green); `e2e/site/progress-spinner-motion.spec.ts` (FBK-012.S8 in Chromium); r1 evidence for S1–S7 carried from r1 | met |
| `FBK-019` | `e2e/site/progress-spinner-docs.spec.ts:16` (FBK-019.S1), carried from r1; prose changed in T006, with T006 green on `progress-spinner-docs.spec.ts` | met |
