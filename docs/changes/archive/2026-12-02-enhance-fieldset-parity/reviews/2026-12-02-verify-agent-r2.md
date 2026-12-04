# Review: enhance-fieldset-parity — verify

**Stage:** verify
**Verdict:** pass
**Counts:** critical 0 · major 0 · minor 0
**Reviewer:** reviewer agent
**Date:** 2026-12-02

## Summary

All three r1 findings are fixed, the locked-test edit is authorized and limited to the block F-02 named, and no regression was found, so the verdict is pass. F-01: the "Disable form" button now binds `[variant]="locked() ? 'filled' : 'outlined'"` next to `[attr.aria-pressed]="locked()"`, so the pressed state is visible as well as announced (`fieldset-disabled.demo.html:2-13`). F-03: `toggleable`, `collapsed`, `collapseLabel` and the `toggleIconTemplate` query have accurate one-line TSDoc (`fieldset.component.ts:106-147`; the `collapseLabel` text matches `aria-label = collapsed ? expandLabel : collapseLabel`), and the regenerated `content/api/fieldset.json` carries all four descriptions. F-02: the edit to `e2e/site/fieldset-docs.spec.ts` is recorded on T005 with `--allow-test-edit` and the user's reason; lines 1-40 and 51-114 are byte-identical to the r1 file (compared against the r1 content), and the change replaces lines 41-47 with a per-section loop (lines 41-49).

The CLI tags the F-02 edit as "weakening" because two `toHaveCount` assertions were removed, but in substance the test is stronger. The removed page-wide counts (intro prose plus Import code block) were not CNT-105.S1 clauses. The new adjacent-sibling selectors (`h2#id + app-prose`, `+ div > app-fieldset-<slug>-demo`, `+ div + div > app-code-block`) prove each section owns its own prose, demo and code block, in order, which is the Then clause the old counts could not prove. The per-demo `toHaveCount(1)` is kept. Every r2 file write (18:03Z for the component, demo and spec; 18:06Z for the API JSON) comes before T005's green checkpoint (18:07:56Z) and the green suite (18:10:28Z). The component's round-2 delta is comment-only (`git diff --stat` against `b708386` grows from 133 to 137 changed lines, which is the 4 added TSDoc lines). The full-site E2E (435 passed) predates these fixes, but they touch only the Fieldset page, its demo and its spec, and the Fieldset E2E re-ran green on T005.

Not counted as findings: lines 46-47 of the E2E are 106 and 101 columns. That is over the repo's `printWidth` 100, and the file was intentionally not run through prettier. CI has no format check (`.github/workflows/ci.yml`), and line 17 was already over 100 in r1. `expandLabel`'s TSDoc is still the existing i18n note rather than a description; it was non-null in r1 and is outside F-03.

## Findings

None.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `CNT-004` | `fieldset-legend.spec.ts:79-171` unchanged (hash `3804c2ad…` matches the T001 lock); S1–S7 assert each Given/Then clause; T003 green and T005 green (`npx jest projects/medra/ui/src/lib/fieldset && npm run build:ui …` exit 0); round-2 component delta is comment-only; suite green 2026-12-02T18:10:28Z; `medra coverage` 8/8 | met |
| `CNT-105` | `e2e/site/fieldset-docs.spec.ts:16-114`: TOC ids and scroll, per-section prose/demo/code-block adjacency (lines 41-49), Basic/Toggleable/Controlled/Indicator/Template (`Amy Rivera` exact)/Disabled/Accessibility behaviour and exact group/region names, no console errors; T005 green with `--allow-test-edit` reason recorded (new lock hash `315761bb…` matches the file); F-01 demo fix in place | met |
