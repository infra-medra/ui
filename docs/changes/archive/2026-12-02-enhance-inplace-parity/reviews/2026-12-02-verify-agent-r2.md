# Review: enhance-inplace-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 0 · minor 1
**Reviewer:** reviewer agent
**Date:** 2026-12-02

## Summary

All eight round-1 findings (F-01 to F-08) are fixed, and both requirements are now `met`. The locked-test edit that medra flagged as "weakening" (+41/-6) removes no assertion. Each replaced line either swaps a host for one that binds nothing, or replaces the S7 `toEqual` with an identity check, which is stricter. The one new finding is minor: the Lazy prose says the loading message is announced, but the status region is inserted already holding that message, so screen readers may not announce it.

## Findings

### F-01 [minor] Lazy prose says the loading message is announced, but the region is inserted with it

**Where:** `projects/site/src/content/docs/inplace-lazy.txt:2-3`, `projects/site/src/app/pages/docs/components/demos/inplace-lazy.demo.html:5-17` · CNT-108
**Problem:** The `role="status"` wrapper is inside the `#content` template, so it enters the DOM on the first activation already holding "Loading orders…". Screen readers announce changes to a live region that already exists. A region inserted together with its content is often not announced, so the loading message may never be read. Swapping in the list 500 ms later is a change inside an existing region, so that part is announced. The prose ("the loading message and the loaded orders are announced") claims more than the demo reliably does.
**Fix:** Reword the prose to say the loaded orders are announced once they arrive. Alternatively, render the status region with empty text first and fill it on the next tick, if announcing the loading message matters.

## Round-1 Findings

| ID | Status | Evidence |
|---|---|---|
| F-01 | fixed | `inplace-parity.spec.ts`: `UnboundHostComponent` (no bindings) runs S1 and the unset half of S8. `ActiveOnlyHostComponent` (only `[(active)]`) runs S9's not-closable clause. Every earlier assertion is kept. |
| F-02 | fixed | `inplace.component.ts:216-224` calls `stopPropagation()` only after handling Escape. `inplace-review.spec.ts:24-36` asserts that the inplace closes and that an ancestor `(keydown)` gets nothing. T005 is red and T006 is green. The TSDoc, the Accessibility prose and the changeset describe this. |
| F-03 | fixed | Basic binds `label = computed(() => \`Edit name, ${name() \|\| 'Not set'}\`)`, which matches the visible text. Accessibility uses "Edit email address, jane@example.com". The TSDoc, the input doc, both prose files and the changeset say to include the displayed value. The E2E name locators are substring matches and still pass (T006 green). |
| F-04 | fixed | `inplace-image.demo.html` pairs `lockup.svg` (`dark:hidden`) with `lockup-inverted.svg` (`hidden dark:block`) inside a `medInplaceContent` span, as `site-header.ts:35-36` does. |
| F-05 | fixed | `inplace.component.ts:153` drops the offset class, so the white offset band is gone. The ring width and the light/dark colors stay. The library-wide untyped offset is now a pending item in `roadmap/roadmap-execucao.md` (written in Portuguese, as CLAUDE.md allows for `roadmap/`). |
| F-06 | fixed | S7 asserts `deactivated.length` is 1 and `deactivated[0]` is `toBe(clickEvent)`. |
| F-07 | fixed | Controlled copies `name` into `draft` on `(activate)`. Save writes the draft back and closes, and Cancel closes without writing it. `FormsModule` is imported. The prose mentions that the display stays focusable under `preventClick`. |
| F-08 | fixed | The lazy content is wrapped in `role="status"` (see the new F-01 for what the prose claims about it). |

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `CNT-013` | `inplace.component.ts` implements every delta clause. Tagged tests `inplace-parity.spec.ts` S1–S10 leave defaults unbound where the scenario relies on them (Article XI). The untagged review case is `inplace-review.spec.ts`. T001 and T005 are red, T003 and T006 are green, and `medra suite` is green. The earlier inplace spec and `e2e/site/inplace-docs.spec.ts` are unchanged since r1. | met |
| `CNT-108` | The page has six `EXAMPLES` sections, each with prose, a demo and a code block, then the API table. `e2e/site/inplace-docs.spec.ts:15-120` asserts every clause of S1. T002 is red; T004 and T006 are green. The caller reports the full-site E2E at 443/443 on the r1 code. | met |
