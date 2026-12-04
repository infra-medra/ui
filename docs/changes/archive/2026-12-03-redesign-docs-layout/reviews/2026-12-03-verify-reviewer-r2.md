# Review: redesign-docs-layout — verify

**Stage:** verify
**Verdict:** pass
**Counts:** critical 0 · major 0 · minor 0
**Reviewer:** reviewer agent
**Date:** 2026-12-03

## Summary

All four round-1 findings (`F-01`–`F-04`) are resolved in the updated shell components, stylesheet, and Playwright E2E specs, while untouched items (`SITE-021.S1`–`S3`, `SITE-016`, `SITE-017`, `86/86` breadcrumb group mappings, `max-w-4xl` `<article>`, viewport-locked sidebars, and `Back to top`) remain intact (carried from r1). Browser checks against the rebuilt static site (`projects/site/dist/analog/public`) confirm `<app-site-header>` sticks at `y = 0` (`bottom: 65`) across `1024x900`–`2560x1200`, quick-jump tabs and TOC example links smoothly scroll sections to `96px` clearance while preserving `aria-current="true"` on `Accessibility` and `Theming` at page bottom, and light/dark contrast ratios meet WCAG 2.1 AA 4.5:1 (`brand-700` on white `5.43:1`, `surface-600` on `surface-100` `6.92:1`). CLI pre-checks confirm `suite: green` (`T001` red, `T002` green), and inspecting the flagged `e2e/site/component-toc.spec.ts` diff confirms round-2 edits are strictly additive with only the previously authorized `SITE-021.S4` removal from archived `enhance-meter-group-parity`.

## Findings

None.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `None` (fast track, empty `Capabilities`; proposal items 1–3 in `docs/changes/redesign-docs-layout/proposal.md:13-20`) | **Re-verified r2 fixes:** `F-01` sticky `<app-site-header>` (`projects/site/src/app/shell/site-header.ts:19-25`, `e2e/site/layout.spec.ts:95-110`; Chromium at `1024x900`, `1280x800`, `1440x900`, `2560x1200` with `headerTop: 0`, `asideTop: 80`, `tocTop: 80`); `F-02` smooth anchor scrolling with `ViewportScroller.setOffset([0, 96])`, `scroll-mt-24`, and `[id^="example-"] { scroll-margin-top: 6rem; }` (`projects/site/src/app/shared/component-doc.ts:193-277`, `projects/site/src/styles.css:78-82`, `e2e/site/component-toc.spec.ts:105-180`; Chromium `#api-reference` and `#example-badge` land at `96px` below viewport top, clearing `65px` header); `F-03` bottom-aware scroll-spy and auto-scroll target pinning (`projects/site/src/app/shared/component-doc.ts:244-346`, `e2e/site/component-toc.spec.ts:128-180`; Chromium confirms `Accessibility` and `Theming` retain `aria-current="true"` on click and `Theming` activates on scroll to bottom); `F-04` WCAG 2.1 AA contrast (`projects/site/src/app/shared/component-doc.ts:70,119,130` `brand-700` `#00776e` on `#ffffff` = `5.43:1`, `dark:brand-400` `#00d3bd` on `#09090b` = `10.47:1`; `projects/site/src/app/shell/site-header.ts:76-78` `surface-600` `#45556c` on `#f1f5f9` = `6.92:1`, `dark:surface-400` `#9f9fa9` on `#27272a` = `5.68:1`). **Carried & evidence checks:** viewport-locked sidebars, `Breadcrumb`, `max-w-4xl`, and `Back to top` (`carried from r1` in `docs/changes/redesign-docs-layout/reviews/2026-12-03-verify-reviewer-r1.md`); CLI `suite: green`, valid `T001`/`T002` TDD evidence, and `e2e/site/component-toc.spec.ts` non-weakening inspection (`SITE-021.S1`–`S3` intact; `SITE-021.S4` previously removed in archived `enhance-meter-group-parity`). | met |
