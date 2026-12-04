# Review: enhance-chip-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 2 · minor 1
**Reviewer:** reviewer agent
**Date:** 2026-12-03

## Summary

The Chip documentation page (`projects/site/src/app/pages/docs/components/chip.page.ts`) implements `REQ FBK-026` with all five "On this page" sections (`Basic`, `Icon`, `Image`, `Template`, `Accessibility`), section prose, working demos, code blocks, API reference table, registered `mini` icons in `projects/site/src/app/app.config.ts`, local SVG data-URI images, and a passing real-browser Playwright test (`npx playwright test e2e/site/chip-docs.spec.ts --reporter=list` exit 0) alongside green CLI pre-checks (`suite: green`, `1/1` scenario covered, valid TDD red/green evidence on `T001`–`T003`, and no test weakening). Two major findings and one minor finding should be addressed before archive: `projects/site/src/content/docs/chip-intro.txt` contradicts the `Basic` section by claiming Chip takes no string label input, `e2e/site/chip-docs.spec.ts` omits assertions for `img[alt]` (`imageAlt`) and local-URI validation in the Image section, and four unused legacy Chip demo files remain in `demos/`. Note that the working tree diff against `abb0287` also includes uncommitted files from earlier archived `enhance-*-parity` changes (`avatar`, `avatar-group`, `badge`, `overlay-badge`, `tag`, plus `button-badge-hydration`), which are outside `enhance-chip-parity`.

## Findings

### F-01 [major] Stale `chip-intro.txt` contradicts `ChipComponent` and the Basic section's `label` input

**Where:** `projects/site/src/content/docs/chip-intro.txt:1-2` · REQ FBK-026
**Problem:** Lines 1–2 of `projects/site/src/content/docs/chip-intro.txt` state *"Chip is a small pill representing an entity — a tag, a filter, a selected item — with its label content projected rather than passed as a string input, the same convention Badge already uses."* This contradicts `ChipComponent` (`projects/medra/ui/src/lib/chip/chip.component.ts:86`, which defines `readonly label = input<string | null>(null)`), the API table (`projects/site/src/content/api/chip.json:2-8`), and the Basic section directly below the intro on `/docs/components/chip` (`projects/site/src/content/docs/chip-basic.txt:1`: *"Display a short entity label using the `label` input or by projecting content between `<med-chip>` tags"* and `projects/site/src/app/pages/docs/components/demos/chip-basic.demo.html:2`: `<med-chip label="Angular" />`).
**Fix:** Update `projects/site/src/content/docs/chip-intro.txt:1-2` to state that Chip accepts its text via the `label` input or projected `<ng-content>`, consistent with `ChipComponent` and `chip-basic.txt`.

### F-02 [major] Image E2E check omits `imageAlt` and strict local-source assertions

**Where:** `e2e/site/chip-docs.spec.ts:91-102` · FBK-026.S1 / Constitution Article XI
**Problem:** `REQ FBK-026` requires that *"all valid demo images SHALL load locally without external network dependencies"*, and Scenario `FBK-026.S1` specifies *"Image shows local `image`/`imageAlt` chips plus broken-image fallback to `icon`"*. In `e2e/site/chip-docs.spec.ts:91-102`, the loop over the two valid image chips asserts visibility, `complete`, `naturalWidth > 0`, and `expect(info.src).not.toContain('pravatar.cc')`, but:
1. Never asserts `img[alt]` (`'Camila Reis'` and `'Diego Souza'`), so omitting `imageAlt` from `projects/site/src/app/pages/docs/components/demos/chip-image.demo.html:2-3` would still pass (`toHaveText` on line 90 checks `ChipComponent`'s visible `label` text, not `img[alt]`).
2. Only excludes `'pravatar.cc'` instead of verifying a local/data URI (`/^data:image\//` or same-origin URL), so an external URL on any other host would pass.
**Fix:** With user authorization for the locked test file (`--allow-test-edit`), update `e2e/site/chip-docs.spec.ts:91-102` to assert `await expect(img).toHaveAttribute('alt', expectedAlts[i])` (`['Camila Reis', 'Diego Souza']`) and `expect(info.src).toMatch(/^data:image\//)` (or same-origin local URL) on both valid image chips.

### F-03 [minor] Unreferenced legacy Chip demo files remain in `demos/`

**Where:** `projects/site/src/app/pages/docs/components/demos/chip-broken-image.demo.ts:1-9`, `projects/site/src/app/pages/docs/components/demos/chip-broken-image.demo.html:1`, `projects/site/src/app/pages/docs/components/demos/chip-remove-icon.demo.ts:1-9`, `projects/site/src/app/pages/docs/components/demos/chip-remove-icon.demo.html:1-6` · REQ FBK-026
**Problem:** After `projects/site/src/app/pages/docs/components/chip.page.ts` replaced the standalone broken-image and remove-icon demos with `ChipImageDemo` and `ChipTemplateDemo`, the four legacy files `chip-broken-image.demo.*` and `chip-remove-icon.demo.*` remain in `projects/site/src/app/pages/docs/components/demos/` with no imports or references anywhere in the repository (`chip-broken-image.demo.html:1` still contains `https://example.invalid/missing-avatar.jpg`).
**Fix:** Delete the unused `chip-broken-image.demo.{ts,html}` and `chip-remove-icon.demo.{ts,html}` files.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `FBK-026` | `e2e/site/chip-docs.spec.ts:14-128` (`FBK-026.S1`, verified passing via `npx playwright test e2e/site/chip-docs.spec.ts --reporter=list` exit 0); tasks `T001` (`red`), `T002` (`green`), `T003` (`green`) in `docs/changes/enhance-chip-parity/tasks.md:7-12`; CLI pre-checks (`suite: green`, `1/1` scenario cited, no test weakening); page and TOC wiring in `projects/site/src/app/pages/docs/components/chip.page.ts:29-138`; five interactive demos in `projects/site/src/app/pages/docs/components/demos/chip-{basic,icon,image,template,accessibility}.demo.*`; local data-URI images in `projects/site/src/app/pages/docs/components/demos/avatar-demo-images.ts:14-15`; section prose in `projects/site/src/content/docs/chip-{basic,icon,image,template,accessibility}.txt`; API table in `projects/site/src/content/api/chip.json:1-71`; registered `mini` icons (`xMark`, `star`, `tag`, `checkCircle`, `user`, `xCircle`) in `projects/site/src/app/app.config.ts:96,116,118,134,140,149` (see `F-01`–`F-03` for intro prose drift, missing `alt`/local-URI assertions, and orphaned legacy demos). | met |
