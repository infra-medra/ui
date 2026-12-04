# Review: enhance-image-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 0 · minor 1
**Reviewer:** reviewer agent
**Date:** 2026-12-03

## Summary

All three r1 findings are fixed. The `<img>` and the fallback panel now inherit the host's rounding, CNT-019.S6 was added and turned red then green (T007, T008), and every demo puts `rounded-lg` on `class`. The changeset now says to keep rounding on `class`. Plan D-03 records the explicit close-button focus, and the Accessibility demo sets `closeLabel` instead of an inert `previewDialogLabel`. No test file from r1 changed (the hashes of `image-display.spec.ts`, `image-preview.spec.ts` and `e2e/site/image-docs.spec.ts` match the r1 snapshot), and the suite is green. One minor finding remains: a sentence in the plan Summary still describes the r1 showcase migration, which this round reverted.

### Status of r1 findings

- **F-01 (fixed):** In `image.component.ts`, `imgClass` (lines 198-199) and `fallbackClass` (lines 201-203) now start with `rounded-[inherit]`, and the button keeps it (line 208). `mergeClasses` still lets an `imageClass` rounding override it, so CNT-019.S4 is unaffected. Because the button is `overflow-hidden` and inherits the host radius, the indicator is clipped to the rounded shape and the focus-ring box-shadow follows it. The 7 demos and the showcase use `class="rounded-lg"`, and the showcase is now identical to `338995b`. The changeset, the TSDoc (lines 48-50) and the Basic and Fallback prose describe the rule.
- **F-02 (fixed):** `plan.md` adds D-03 with the jsdom rationale, and the Focus paragraph cites it. `image-preview.component.ts` is unchanged.
- **F-03 (fixed):** `image-accessibility.demo.html` drops `previewDialogLabel` and sets `closeLabel="Close preview"`. `image-accessibility.txt` names it.

## Findings

### F-01 [minor] Plan Summary still says the showcase moves its classes to `imageClass`

**Where:** `docs/changes/enhance-image-parity/plan.md` "Summary", paragraph "Host and image classes", last sentence · CNT-019
**Problem:** The plan still says: "The showcase moves its `med-image` classes to `imageClass`, and the changeset tells consumers to do the same for classes meant for the image." After the F-01 fix, `projects/showcase/src/app/app.html` keeps `class="rounded-lg"` and `class="size-32 rounded-lg"` (lines 717, 732 and 736), with no diff against `338995b`. The changeset now tells consumers to keep rounding on `class` and to move only other image classes. The plan describes the r1 state, not the code that ships.
**Fix:** Replace that sentence with something like: "The showcase keeps its `class="rounded-lg"`, now inherited by the `<img>`, and the changeset tells consumers to keep rounding on `class` and to move other classes meant for the image to `imageClass`."

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `CNT-019` | S1–S5 in `projects/medra/ui/src/lib/image/image-display.spec.ts:76-144`, unchanged since r1. The new S6 test (`projects/medra/ui/src/lib/image/image-review.spec.ts:20-35`) asserts `rounded-lg` on the host, `rounded-[inherit]` on the preview button and the `<img>`, and `rounded-[inherit]` on the fallback panel after an error. T007 red, T008 green. Suite green, coverage 16/16. | met |
| `CNT-020` | S1–S9 in `projects/medra/ui/src/lib/image/image-preview.spec.ts:121-246`, unchanged since r1. The only change to the implementation since r1 is the class change in `image.component.ts`, and `image-preview.component.ts` is unchanged. Browser focus ring and focus movement are covered in `e2e/site/image-docs.spec.ts:60-93`. T008 green evidence includes the E2E. | met |
| `CNT-110` | `e2e/site/image-docs.spec.ts:16-145`, unchanged since r1, covers the 7 sections and each demo's behavior. The demo and prose changes from this round keep the names the E2E asserts, including "Enlarge photo, Garden path in spring". T008 green evidence includes `npm run build:site` and the E2E. | met |
