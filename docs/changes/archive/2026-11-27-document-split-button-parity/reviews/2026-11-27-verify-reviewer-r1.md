# Review: document-split-button-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 1 · minor 1
**Reviewer:** reviewer agent
**Date:** 2026-11-27

## Summary

The fast-track documentation change `document-split-button-parity` adds `EXAMPLES` ("On this page") navigation, 10 documented sections (`Basic` through `Accessibility`), 10 `.txt` prose fragments, 9 new demo components, and Playwright E2E coverage in `e2e/site/split-button-docs.spec.ts` without touching `projects/medra/ui/` or violating the constitution. Both the Jest suite (`Suite: green`) and the focused Playwright test (`npx playwright test --reporter=list --project=site e2e/site/split-button-docs.spec.ts`, `1 passed`, exit `0`) pass cleanly. However, `projects/site/src/content/docs/split-button-intro.txt` still states that there is no content-projection slot on the primary button, directly contradicting the new `Template` (`#content`) section on the same page (`major`), and the E2E spec omits behavior/attribute assertions for several demos (`minor`).

## Findings

### F-01 [major] Intro prose contradicts the documented `#content` template feature

**Where:** `projects/site/src/content/docs/split-button-intro.txt:6-7` · `T002`
**Problem:** `split-button.page.ts:87` renders `introContent` at the top of the SplitButton page, where lines 6–7 still state: `` `label`/`icon` are plain inputs, not projected content — there's no slot for arbitrary markup on the primary button. `` This is factually incorrect and directly contradicts the new `Template` section (`projects/site/src/app/pages/docs/components/split-button.page.ts:132-135`, `projects/site/src/content/docs/split-button-template.txt:1`), the API table entry (`projects/site/src/content/api/split-button.json:108-113`), and `SplitButtonComponent.contentTemplate` (`projects/medra/ui/src/lib/split-button/split-button.component.ts:89`).
**Fix:** Update `projects/site/src/content/docs/split-button-intro.txt:6-7` to remove the stale claim and accurately state that `label`/`icon` handle standard buttons while `<ng-template #content>` projects custom markup into the primary action button.

### F-02 [minor] E2E spec omits assertions for `menuButtonDisabled`, `Icons`, `Rounded`, `Text`, `Outlined`, `Basic` item selection, and `Accessibility` keyboard navigation

**Where:** `e2e/site/split-button-docs.spec.ts:95-115` · `T001`
**Problem:** While `e2e/site/split-button-docs.spec.ts` verifies all 10 section headings, TOC links, `app-prose`/`app-code-block` counts, and basic toggle/escape, it leaves gaps across the new demos: `Disabled` (lines 101–105) checks the first two buttons (`disabled` and `buttonDisabled`) but never asserts `med-split-button` #3 (`menuButtonDisabled`: primary enabled, toggle disabled); `Accessibility` (lines 111–112) checks `aria-label="Account actions"` without verifying `aria-haspopup="menu"`, `aria-expanded`, or keyboard navigation inside the opened menu described by `split-button-accessibility.txt:1`; `Basic` does not click the primary button or pick a menu item; and `Icons`, `Rounded`, `Text`, and `Outlined` have no demo-specific assertions beyond page load without errors.
**Fix:** In `e2e/site/split-button-docs.spec.ts`, assert primary enabled / toggle disabled on `disabledDemo.locator('med-split-button').nth(2)`, test opening `a11yToggle` and navigating/closing the menu with keyboard keys, exercise primary click and item selection in `app-split-button-basic-demo`, and add concrete assertions for custom `icon`/`dropdownIcon` SVG rendering (`Icons`), pill border-radius classes/styles (`Rounded`), and `outlined`/`text` demo visibility.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| None (fast track; `Capabilities: None`) | All `proposal.md` deliverables and `T001`–`T002` verified: `projects/site/src/app/pages/docs/components/split-button.page.ts` (`EXAMPLES` + 10 example sections), 10 `projects/site/src/content/docs/split-button-*.txt` files, 9 new `split-button-*.demo.{ts,html}` pairs, Jest `Suite: green`, and `npx playwright test --reporter=list --project=site e2e/site/split-button-docs.spec.ts` (`1 passed`, exit `0`) | met |
