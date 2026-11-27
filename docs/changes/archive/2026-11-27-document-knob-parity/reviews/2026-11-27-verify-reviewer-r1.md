# Review: document-knob-parity — verify

**Stage:** verify
**Verdict:** fail
**Counts:** critical 1 · major 1 · minor 1
**Reviewer:** reviewer agent
**Date:** 2026-11-27

## Summary

The fast-track documentation change `document-knob-parity` adds `EXAMPLES` ("On this page") with `example-*` IDs, all 14 PrimeNG parity sections (`Basic`, `Min/Max`, `Step`, `Template`, `Stroke`, `Size`, `Color`, `Reactive`, `ReadOnly`, `Disabled`, `Template Driven`, `Reactive Forms`, `Signal Forms`, `Accessibility`), heading-free `.txt` prose files, 12 new interactive demo pairs, and `e2e/site/knob-docs.spec.ts` with zero edits under `projects/medra/ui/`. While `medra suite` (`Suite: green`) and `e2e/site/knob-docs.spec.ts` (`1 passed`) pass, the verdict is `fail` because adding `EXAMPLES` to `/docs/components/knob` breaks the existing `e2e/site/component-toc.spec.ts` (`SITE-021.S4`) test whose `NO_EXAMPLES_URL` still points to `/docs/components/knob`, alongside one major prose inaccuracy in `knob-colors-template.txt` and minor assertion gaps in `e2e/site/knob-docs.spec.ts`.

## Findings

### F-01 [critical] Existing `e2e/site/component-toc.spec.ts` (`SITE-021.S4`) fails against `/docs/components/knob`

**Where:** `e2e/site/component-toc.spec.ts:5,76-81` · `projects/site/src/app/pages/docs/components/knob.page.ts:57-72,107` · `T002`
**Problem:** `e2e/site/component-toc.spec.ts:5` sets `const NO_EXAMPLES_URL = '/docs/components/knob';` so `SITE-021.S4` can verify that a component page without examples shows only the four fixed TOC links (`['Examples', 'API reference', 'Accessibility', 'Theming']`). Because `knob.page.ts:57-72,107` now supplies 14 `EXAMPLES` to `<app-component-doc>`, running `npx playwright test --reporter=list --project=site e2e/site/knob-docs.spec.ts e2e/site/component-toc.spec.ts` fails `SITE-021.S4` at `e2e/site/component-toc.spec.ts:80` (exit code `1`: expected the 4 fixed parts, received 18 TOC links including all 14 Knob examples).
**Fix:** Update `NO_EXAMPLES_URL` in `e2e/site/component-toc.spec.ts:5` to a component docs route that still defines no `EXAMPLES` (for example `/docs/components/slider`, whose page `projects/site/src/app/pages/docs/components/slider.page.ts:33` passes no `[examples]` input), and re-run `npx playwright test --reporter=list --project=site e2e/site/component-toc.spec.ts e2e/site/knob-docs.spec.ts` to verify both specs pass.

### F-02 [major] `knob-colors-template.txt` in the `Color` section misstates `valueTemplate` as function-only and duplicates `Template` prose

**Where:** `projects/site/src/content/docs/knob-colors-template.txt:3-4` · `projects/site/src/app/pages/docs/components/knob.page.ts:128-146` · `T002`
**Problem:** Although `knob-colors-template.txt` is now heading-free, lines 3–4 under `<h2 id="example-color">Color</h2>` still state: `` `valueTemplate` formats the displayed value text: a plain `(value: number) => string` function, not a `TemplateRef` — the label is always plain text, so a function is enough. `` In `KnobComponent` (`projects/medra/ui/src/lib/knob/knob.component.ts:138,185-195`, tested by `[UI-010.S2]` in `projects/medra/ui/src/lib/knob/knob.component.spec.ts:253-260`), `valueTemplate` accepts both `string` (`{value}` placeholders) and `(value: number) => string`. Leaving those lines in `knob-colors-template.txt` directly contradicts both `KnobComponent` and `knob-template.txt:1` (`Pass valueTemplate as a formatting string or (value: number) => string function to customize the center readout.`) rendered two sections earlier on the same page.
**Fix:** Remove the `valueTemplate` lines from `projects/site/src/content/docs/knob-colors-template.txt:3-4` so the `Color` section documents only `valueColor`, `rangeColor`, and `textColor` (and optionally remove `[valueTemplate]="formatTemperature"` from `knob-colors-template.demo.html:8` / `knob-colors-template.demo.ts:12` once `e2e/site/knob-docs.spec.ts:63` checks color styles instead of `'°C'`).

### F-03 [minor] `e2e/site/knob-docs.spec.ts` does not assert `Color` SVG styles, `ReadOnly`/`Disabled` non-interactivity, or `aria-invalid` clearing on form recovery

**Where:** `e2e/site/knob-docs.spec.ts:60-98` · `T001`
**Problem:** Several demo checks in `e2e/site/knob-docs.spec.ts` omit the key attribute or style asserted by their section:
- Line 63 (`Color`) checks `toContainText('°C')` on `app-knob-colors-template-demo` rather than asserting the `valueColor` (`#f97316`), `rangeColor` (`#fed7aa`), and `textColor` (`#c2410c`) inline SVG `stroke`/`fill` styles (`knob.component.ts:110-113`), so dropping all color bindings would still pass.
- Lines 72–73 (`ReadOnly`, `Disabled`) assert `aria-readonly="true"` and `aria-disabled="true"` without checking `tabindex="-1"` or confirming keyboard input leaves `ReadOnly`'s `aria-valuenow="65"` unchanged.
- Lines 75–97 (`Template Driven`, `Reactive Forms`, `Signal Forms`) check that error text hides after `ArrowUp` without asserting `aria-invalid` is cleared (`not.toHaveAttribute('aria-invalid', 'true')`).
- Line 60 (`Template`) asserts `toContainText('%')` on the container rather than checking `svg text` content (`'60%'`).
**Fix:** Update `e2e/site/knob-docs.spec.ts:60-98` to assert `style` (`stroke`/`fill`) on `app-knob-colors-template-demo`'s `<path>` and `<text>` elements, verify `tabindex="-1"` on `ReadOnly`/`Disabled` (and `aria-valuenow="65"` preservation on `ReadOnly`), assert `not.toHaveAttribute('aria-invalid', 'true')` after `ArrowUp` in all three form demos, and assert `'60%'` directly on `app-knob-template-demo svg text`.

## Coverage

No delta specifications exist under `docs/changes/document-knob-parity/specs/` (`track: fast`, `Capabilities: None`; CLI pre-check `0/0 scenarios cited by a test`). Scope deliverables from `docs/changes/document-knob-parity/proposal.md` are traced below:

| Requirement | Evidence | Status |
|---|---|---|
| `proposal.md` §Scope (`EXAMPLES` with `example-*` IDs, 14 Knob doc sections, heading-free `.txt` prose, interactive demos, `e2e/site/knob-docs.spec.ts`, zero edits in `projects/medra/ui/`) | `T001` (`red` 2026-11-27), `T002` (`green` 2026-11-27), `medra suite` (`Suite: green`), `grep -n "^#" projects/site/src/content/docs/knob-*.txt` (`NO_HEADINGS`), `projects/site/src/app/pages/docs/components/knob.page.ts:57-184`, `npx playwright test --reporter=list --project=site e2e/site/knob-docs.spec.ts e2e/site/component-toc.spec.ts` (`knob-docs.spec.ts` passed; `component-toc.spec.ts` `SITE-021.S4` failed at line 80) | partial |
