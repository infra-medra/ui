# Review: enhance-tag-parity — verify

**Stage:** verify
**Verdict:** fail
**Counts:** critical 1 · major 1 · minor 0
**Reviewer:** reviewer agent
**Date:** 2026-12-03

## Summary

The expanded Tag docs page (`projects/site/src/app/pages/docs/components/tag.page.ts`), its six section prose files, icon registrations in `projects/site/src/app/app.config.ts`, and API reference (`projects/site/src/content/api/tag.json`) satisfy most of `REQ FBK-023`, and CLI pre-checks confirm `suite: green`, `1/1` scenario coverage, valid TDD evidence (`T001`–`T003`), and no test weakening. However, verification fails because `tag-basic.demo.html` omits a projected `<med-tag>` example required by `FBK-023.S1` (*"Basic shows value and projected tags"*), and `e2e/site/tag-docs.spec.ts` violates Constitution Article XI by asserting only 1 `value` tag in Basic and omitting visibility/label checks in Accessibility, Icon, Severity, and Template. Note that `git diff abb0287` also shows uncommitted working-tree files from the previously archived `enhance-avatar-parity` and `enhance-badge-parity` changes alongside `enhance-tag-parity`.

## Findings

### F-01 [critical] Basic demo omits a projected tag and its scenario test asserts only one `value` tag

**Where:** `projects/site/src/app/pages/docs/components/demos/tag-basic.demo.html:1-3`; `e2e/site/tag-docs.spec.ts:67-72` · FBK-023.S1 / Constitution Article XI
**Problem:** Scenario `FBK-023.S1` requires *"Basic shows value and projected tags"* (`docs/changes/enhance-tag-parity/specs/feedback-and-status/spec.md:16`), and `projects/site/src/content/docs/tag-basic.txt:1` states *"The `value` input sets the text displayed inside `med-tag`, or you can project custom content directly between its opening and closing tags."* However, `tag-basic.demo.html:1-3` renders only `<med-tag value="New" />` with no projected `<med-tag>...</med-tag>` tag, and `e2e/site/tag-docs.spec.ts:70-72` asserts `await expect(basicTags).toHaveCount(1)` and `await expect(basicTags.first()).toHaveText('New')`, leaving the projected-tag clause both unimplemented and untested under Constitution Article XI.
**Fix:** Add a projected `<med-tag>` example alongside `<med-tag value="New" />` in `projects/site/src/app/pages/docs/components/demos/tag-basic.demo.html` (e.g., `<med-tag>Projected</med-tag>` or `<med-tag severity="secondary">Draft</med-tag>`), and with user authorization for the locked test file (`--allow-test-edit`), update `e2e/site/tag-docs.spec.ts:67-72` to assert that `app-tag-basic-demo med-tag` renders both the `value` tag and the projected tag as visible with their expected labels.

### F-02 [major] Scenario test omits visibility and label assertions for Accessibility, Icon, Severity, and Template clauses

**Where:** `e2e/site/tag-docs.spec.ts:75-116` · FBK-023.S1 / Constitution Article XI
**Problem:** Several clauses of `FBK-023.S1` are only partially asserted in `e2e/site/tag-docs.spec.ts`:
1. **Accessibility (`lines 109-116`):** Asserts `toContainText('Verified')` and `toContainText('Beta')`, which in Playwright match hidden `textContent`, without calling `.toBeVisible()` on `a11yTags.nth(0)`, `a11yTags.nth(1)`, or `a11yIcons.first()`, and without verifying that the labels are not `.sr-only` — despite `FBK-023.S1` requiring *"status tags with visible text labels and decorative icons"*.
2. **Icon (`lines 95-100`):** Asserts 4 visible `med-tag med-icon svg` elements without asserting `iconDemo.locator('med-tag')` has count 4 with visible labels (`['Success', 'Info', 'Warn', 'Danger']`), so a single tag containing 4 icons or blank labels would pass.
3. **Severity (`lines 75-84`):** Checks 6 distinct `backgroundColor` values without verifying the expected six severity labels (`['Primary', 'Secondary', 'Success', 'Info', 'Warn', 'Danger']`), so any six distinct severities (such as `help`/`contrast`) would pass.
4. **Template (`lines 103-106`):** Asserts `custom-status-dot` and `custom-version-badge` visibility without asserting that `templateDemo.locator('med-tag med-icon svg')` is visible (`count === 1`) and the projected text labels (`Live`, `Release`, `v2.4`) render visibly.
**Fix:** With user authorization for the locked test file (`--allow-test-edit`), add assertions in `e2e/site/tag-docs.spec.ts`: in Accessibility, assert `toBeVisible()` on both `med-tag` elements and `a11yIcons.first()` plus `a11yDemo.locator('.sr-only')` count `0`; in Icon, assert `iconDemo.locator('med-tag')` has count 4 with visible labels `['Success', 'Info', 'Warn', 'Danger']`; in Severity, assert `severityDemo.locator('med-tag')` has text `['Primary', 'Secondary', 'Success', 'Info', 'Warn', 'Danger']`; and in Template, assert `templateDemo.locator('med-tag med-icon svg')` count `1` and `toBeVisible()`, along with `toContainText` on the visible `med-tag` elements.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `FBK-023` | Page and section wiring in `projects/site/src/app/pages/docs/components/tag.page.ts:32-135`, section prose in `projects/site/src/content/docs/tag-*.txt`, API table in `projects/site/src/content/api/tag.json:1-37`, registered `mini` icons in `projects/site/src/app/app.config.ts:95,115,117-118,134`, tasks `T001`–`T003` (`docs/changes/enhance-tag-parity/tasks.md:7-12`), and CLI pre-checks (`suite: green`, `1/1` scenario cited, valid TDD evidence, no test weakening); fails `FBK-023.S1` and Constitution Article XI because `projects/site/src/app/pages/docs/components/demos/tag-basic.demo.html:1-3` omits a projected tag and `e2e/site/tag-docs.spec.ts:67-116` omits projected-tag and clause assertions (`F-01`, `F-02`) | partial |
