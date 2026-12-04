# Review: document-accordion-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 2 · minor 1
**Reviewer:** reviewer agent
**Date:** 2026-11-26

## Summary

Round 1 verification passes with findings (`pass-with-findings`): `medra validate document-accordion-parity --stage tasks --json` passes, CLI TDD pre-checks pass (`T001` has `red` evidence and `T002` has `green` evidence), `Suite: green` (`npm test`), and `npx playwright test --reporter=list --project=site e2e/site/accordion-docs.spec.ts` passes in Chromium (`1 passed`). The most important finding (`F-01`) is that three pre-existing prose fragments (`accordion-multiple.txt`, `accordion-rich-header.txt`, and `accordion-events.txt`) still begin with `##` markdown headings, rendering duplicate `<h2>` headings directly beneath the new `<h2 id="example-*">` headings in `accordion.page.ts` (including mismatched `Indicator` vs `Events and custom icons` headings). In addition, `F-02` flags 32 unrelated `toggle-switch`, spec, and `projects/medra/ui/` files from uncommitted archived changes polluting `diff_base: c205169`, and `F-03` notes incomplete E2E assertions across 4 of the 8 demos and APG keyboard keys.

## Findings

### F-01 [major] Duplicate `<h2>` headings rendered in `Multiple`, `Template`, and `Indicator` sections

**Where:** `projects/site/src/app/pages/docs/components/accordion.page.ts:87-88,102-103,112-113`, `projects/site/src/content/docs/accordion-multiple.txt:1`, `projects/site/src/content/docs/accordion-rich-header.txt:1`, `projects/site/src/content/docs/accordion-events.txt:1` · T002 (Constitution Article VI)
**Problem:** `accordion.page.ts` adds `<h2 id="example-multiple">Multiple</h2>`, `<h2 id="example-template">Template</h2>`, and `<h2 id="example-indicator">Indicator</h2>` directly above `<app-prose>` fragments whose `.txt` files still begin with `## Multiple mode`, `## Rich header content`, and `## Events and custom icons`. Inspecting the prerendered HTML (`projects/site/dist/analog/public/docs/components/accordion/index.html`) confirms two consecutive `<h2>` headings with no intervening body copy in all three sections (`Multiple` followed by `Multiple mode`, `Template` by `Rich header content`, and `Indicator` by the mismatched `Events and custom icons`), whereas the five newly added sections (`Basic`, `Controlled`, `Disabled`, `Dynamic`, `Accessibility`) have no `##` in their `.txt` files.
**Fix:** Remove the leading `## Multiple mode`, `## Rich header content`, and `## Events and custom icons` lines from `projects/site/src/content/docs/accordion-multiple.txt:1`, `projects/site/src/content/docs/accordion-rich-header.txt:1`, and `projects/site/src/content/docs/accordion-events.txt:1` (or align all 8 sections on `<app-prose id="example-*" [content]="..." />` with `##` headings in `.txt`, matching `checkbox.page.ts` and `tabs.page.ts`), then rebuild the site.

### F-02 [major] Working-tree diff against `diff_base: c205169` includes 32 unrelated `toggle-switch` and library files outside `proposal.md` scope

**Where:** `docs/changes/document-accordion-parity/.medra.yaml:5,40-85` and `docs/changes/document-accordion-parity/proposal.md:24,37` · T002
**Problem:** `proposal.md:24` marks `Library changes in projects/medra/ui/` as out of scope and `proposal.md:37` restricts `Impact` to Accordion site docs, demos, `.txt` files, and `e2e/site/accordion-docs.spec.ts`. However, the embedded `git diff c205169` (47 files total) includes 32 unrelated files from previously archived changes (`docs/changes/archive/2026-11-26-document-toggle-switch-parity` and `docs/changes/archive/2026-11-26-add-toggle-switch-handle-template`) left uncommitted on `c205169`: `.changeset/toggle-switch-handle-template.md`, `docs/specs/form-choice-inputs/spec.md`, 3 `projects/medra/ui/src/lib/toggle-switch/*` files, `toggle-switch.page.ts`, 16 `toggle-switch-*.demo.*` files, 9 `toggle-switch-*.txt` files, and `e2e/site/toggle-switch-docs.spec.ts` (31 of those also appear in `.medra.yaml:40-85` `handoff_snapshots`, alongside uncommitted `docs/changes/archive/INDEX.md`).
**Fix:** Commit the already-archived `toggle-switch` changes before committing or archiving `document-accordion-parity` (and rebase/update `diff_base` so `document-accordion-parity`'s diff isolates only the 15 Accordion files and its change docs), without reverting the archived ToggleSwitch work.

### F-03 [minor] E2E spec checks prose/code-block counts only and leaves 4 demos and 4 keyboard keys unexercised

**Where:** `e2e/site/accordion-docs.spec.ts:33-59` · T001
**Problem:** `e2e/site/accordion-docs.spec.ts` passes (`1 passed`), and its edits relative to the `T001` `red` snapshot strengthen assertions (`exact: true` and `toBeDisabled()`). However, lines `33-34` assert only `toHaveCount(9)` for `app-prose` and `app-code-block` without verifying visibility and non-empty text per section (or single `<h2>` per section), and lines `36-58` exercise only `Controlled`, `Disabled`, `Dynamic`, and `Accessibility` (`ArrowDown` and `Enter`), leaving `Basic` (`app-accordion-basic-demo`), `Multiple` (`app-accordion-multiple-demo`), `Template` (`app-accordion-rich-header-demo`), `Indicator` (`app-accordion-events-demo` `plus`/`minus` icon swap and `opened`/`closed` event log), and `ArrowUp`, `Home`, `End`, and `Space` unverified in Playwright.
**Fix:** Update `e2e/site/accordion-docs.spec.ts` to assert non-empty visible `.docs-prose` and `<app-code-block> pre code` per section (and no duplicate `<h2>` inside `.docs-prose`), and exercise `Basic`, `Multiple`, `Template`, `Indicator`, and `ArrowUp`/`Home`/`End`/`Space` in `Accessibility`.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `— (no spec delta)` | Fast-track documentation-only change (`docs/changes/document-accordion-parity/specs/` is empty; `proposal.md:28-33`; `0/0` scenarios). All `proposal.md:15-17` deliverables are present (`projects/site/src/app/pages/docs/components/accordion.page.ts:38-47,76-123`, `projects/site/src/app/pages/docs/components/demos/accordion-{controlled,disabled,dynamic,accessibility}.demo.{ts,html}`, `projects/site/src/content/docs/accordion-{basic,controlled,disabled,dynamic,accessibility}.txt`, and `e2e/site/accordion-docs.spec.ts:1-62`); `medra validate document-accordion-parity --stage tasks --json` exits `0`; CLI TDD pre-checks pass (`T001` `red`, `T002` `green`); `Suite: green` (`npm test` exit `0`); and `npx playwright test --reporter=list --project=site e2e/site/accordion-docs.spec.ts` passes (`1 passed`) with zero page or console/hydration errors. Open findings: `F-01` [major], `F-02` [major], and `F-03` [minor]. | met |
