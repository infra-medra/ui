# Review: enhance-image-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 0 · minor 3
**Reviewer:** reviewer agent
**Date:** 2026-12-03

## Summary

Every scenario of CNT-019, CNT-020 and CNT-110 has a test that asserts its Given and Then clauses, and the implementation matches the deltas. `class` goes only on the host. `imageClass` goes on the `<img>` and the fallback panel. The `#image` and `#preview` template contexts match the plan, and every preview input reaches the overlay through `setInput`. The extra `afterNextRender` focus on the close button is correct and does not conflict with the CDK focus trap in a browser. The most important finding is F-01: the preview button inherits its corner radius only from the host. The changeset, the demos and the showcase all put rounding in `imageClass`, so the focus ring and the hover/focus indicator stay square around a rounded image.

## Findings

### F-01 [minor] Preview focus ring and indicator ignore rounding set through `imageClass`

**Where:** `projects/medra/ui/src/lib/image/image.component.ts:204-207` · CNT-020; `projects/site/src/app/pages/docs/components/demos/image-preview.demo.html:7`, `image-preview-source.demo.html:8`, `image-template.demo.html:7`, `image-accessibility.demo.html:9`, `projects/showcase/src/app/app.html:725`, `.changeset/image-parity.md`
**Problem:** The plan added `rounded-[inherit]` to the preview button so that the button keeps the image's shape. That class inherits from the host, and only `class` reaches the host. The changeset tells consumers to "move classes meant for the image, such as rounding … to the new `imageClass`", and every preview demo and the showcase do exactly that (`imageClass="rounded-lg"`, with no rounding on `class`). The result:
- The button stays square.
- Its `focus-visible:ring-(length:--focus-ring-width)` box-shadow draws a square ring around a rounded image.
- The `bg-surface-950/40` indicator layer (`absolute inset-0`, clipped only by the square button) darkens the page in the four corners outside the rounded `<img>` on hover and on keyboard focus.

The E2E only checks that `boxShadow` is not `none` and that the indicator opacity is `1`, so it cannot catch this.
**Fix:** Choose one of these:
- (a) Document the rule and follow it. In the changeset migration note and in `image-preview.txt` or `image-basic.txt`, say that preview images should also put their rounding on `class` (for example `class="rounded-lg" imageClass="rounded-lg"`), so that the button inherits it. Then apply that to the four preview demos and the showcase preview.
- (b) Make the button follow the image. Add `rounded-[inherit]` to the `<img>` and tell consumers to put rounding on `class` alone. That way one class shapes the host, the button, the ring, the indicator and the image.

### F-02 [minor] Initial focus uses a second mechanism that the plan does not record

**Where:** `projects/medra/ui/src/lib/image/image-preview.component.ts:114`, `:182-185` · CNT-020.S6, plan.md "Focus"
**Problem:** The plan says that `cdkFocusInitial` alone gives the overlay its initial focus. The implementation also calls `closeButton.focus()` in `afterNextRender`. This is correct, and it does not conflict with the focus trap in a browser:
- CDK 21.2 `FocusTrap.focusInitialElementWhenReady()` also runs through `afterNextRender` (`_a11y-module-chunk.mjs:329-336`), and it focuses the same `[cdkFocusInitial]` element. Whichever call runs second is a no-op.
- The trap's anchors still keep Tab inside the dialog.
- `OverlayService` captures `previouslyFocused` synchronously right after `attach()`, before either callback runs (`overlay.service.ts:345`), so focus restore to the preview button is unaffected. The E2E confirms this: it checks that close is focused and that the trigger is focused again after Escape.

Two side effects remain:
- In jsdom the CDK path fails (no layout) and logs `Element matching '[cdkFocusInitial]' is not focusable.` 8 times per run of `image-preview.spec.ts` (observed on a focused run). The unit test of CNT-020.S6 passes through the explicit `focus()` alone, so the `cdkFocusInitial` path is exercised only by the E2E.
- The approved plan now describes a different mechanism from the one that ships.

**Fix:** Record the second mechanism in plan.md: amend the "Focus" paragraph, or add a decision D-03 that gives the jsdom rationale. Keep both mechanisms. As an option, drop the `cdkFocusInitial` attribute and rely on the explicit focus alone, which also removes the dev-mode warning. Do this only if the plan is updated to say so.

### F-03 [minor] Accessibility demo shows a dialog label that never applies and omits the translated toolbar labels

**Where:** `projects/site/src/app/pages/docs/components/demos/image-accessibility.demo.html:6` · CNT-110, plan.md "Docs"
**Problem:** The demo sets `previewDialogLabel="Photo preview"` together with `alt="Garden path in spring"`. The dialog name is `alt() || dialogLabel()` (`image-preview.component.ts:163`), so the label never applies, and a reader copying the code block would believe it names the dialog. The plan also says the Accessibility demo shows "translated labels". The demo sets none of `zoomInLabel`, `zoomOutLabel`, `rotateLeftLabel`, `rotateRightLabel` or `closeLabel`. Only the prose mentions them.
**Fix:** Remove `previewDialogLabel` from the demo and set one or more toolbar labels instead (for example `closeLabel="Close preview"`), so the code block shows what the prose describes. The prose sentence "or by `previewDialogLabel` without one" can stay as it is.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `CNT-019` | S1–S5 in `projects/medra/ui/src/lib/image/image-display.spec.ts:76-144`. S4 asserts `w-64` on the host and not on the `<img>`, `rounded-lg`, `object-fit: cover` and `loading="lazy"` on the `<img>`, and `rounded-lg` on the fallback panel and not on the host. S5 asserts the template's `src`/`alt`, a single `<img>`, and that `errorCallback` emits `imageError` and shows the fallback. T001 red, T004 green. Unchanged `image.component.spec.ts` is green (suite green). | met |
| `CNT-020` | S1–S9 in `projects/medra/ui/src/lib/image/image-preview.spec.ts:121-246`. S5 leaves `previewLabel` unbound (Article XI) and checks both names, the typed ring class and `group-focus-visible:opacity-100`. S6 checks focus on close and its return to the trigger. S7 checks `src`/`srcset`/`sizes` passed through `setInput`. S8 checks the 5 toolbar names and the dialog name. S9 checks the indicator, the 5 icon templates and the `#preview` context with `transform` updating after zoom. The browser focus ring and focus movement are confirmed in `e2e/site/image-docs.spec.ts:60-93`. T002 red, T005 green. | met |
| `CNT-110` | `e2e/site/image-docs.spec.ts:16-145`: the 7 TOC anchors, prose + demo + code block per section, and each demo's behavior as listed in S1. The page is `image.page.ts`, with seven `EXAMPLES`. T003 red, T006 green. | met |
