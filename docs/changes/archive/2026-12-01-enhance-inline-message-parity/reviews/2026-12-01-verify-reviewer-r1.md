# Review: enhance-inline-message-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 0 · minor 1
**Reviewer:** reviewer agent
**Date:** 2026-12-01

## Summary

Both touched requirements are met. `med-inline-message` gains `icon`, `size` and the `#icon` slot exactly as the plan describes, the text wraps, and the docs page has the six indexed sections with every `mini` icon it uses registered (including `pencil`, `chatBubbleLeftEllipsis` and `megaphone`). Tests are new files only, no existing test was weakened, and the TDD evidence is complete. The single finding is documentation: the advertised escape hatch "add `truncate` through `class` to keep it on one line" does not truncate. In Chromium it keeps the text on one line but overflows the container with no ellipsis.

## Findings

### F-01 [minor] The documented `truncate` escape hatch overflows instead of truncating

**Where:** `projects/medra/ui/src/lib/inline-message/inline-message.component.ts:42` (class TSDoc), `.changeset/inline-message-parity.md:5`, `projects/site/src/content/docs/inline-message-form.txt:3` · FBK-003, plan D-01
**Problem:** Plan D-01 and three public texts tell consumers who want the old one-line behavior to "add `truncate` through `class`". The consumer `class` is merged onto the `inline-flex` wrapper span (and stays as a static class on the `inline-flex` host). On a flex container, `text-overflow: ellipsis` has no effect because the text sits in a flex item (`<span class="min-w-0">`), not in the wrapper's own inline content. `white-space: nowrap` also makes the host's min-content width equal to the full text width, so the host does not shrink to its container. Reproduced in Chromium (Playwright, a scratch page with the same structure and `overflow:hidden; text-overflow:ellipsis; white-space:nowrap` on host and wrapper, inside a 200px container): host width 460.9px and text height 16px (one line). The text overflowed the container with no clipping and no ellipsis. So the migration note in the changeset for the wrapping change recommends something that produces overflow, not truncation.
**Fix:** Either remove the "add `truncate` through `class`" sentence from the TSDoc, the changeset and `inline-message-form.txt` (and amend D-01's rationale), or make it true. For example, document `class="max-w-full truncate"` only after confirming in a real browser that it clips. Real ellipsis would need `truncate` on the text span, which consumers cannot reach; that would be a follow-up change with its own scenario, not a docs tweak.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `FBK-003` | S1–S3 in `inline-message-parity.spec.ts:34,46,55` (unchanged, still green); S4–S7 in `inline-message-icon-size.spec.ts:55,61,67,77` assert the `pencil` override plus `text-danger-600`, the template replacing `med-icon`, all three size pairs with `size` unset for the default, and no `truncate`/`whitespace-nowrap` on the text span; wrapping is checked in a real browser by the Form assertion in `e2e/site/inline-message-docs.spec.ts:308-317`; tasks T001 red, T003 green | met |
| `FBK-017` | `e2e/site/inline-message-docs.spec.ts:8-80` asserts the six `h2#example-*` anchors and TOC links, prose/demo/code-block counts, six severities, the custom icon and template, three increasing font sizes, the wrapping error below its `aria-describedby` field, two polite status regions, and no `stroke-dasharray` placeholder or `[med-icon]` console warning; every icon used is registered in the mini set in `projects/site/src/app/app.config.ts:105,111-118`; tasks T002 red, T004 green | met |
