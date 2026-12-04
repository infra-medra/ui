# Review: enhance-avatar-group-parity — verify

**Stage:** verify
**Verdict:** fail
**Counts:** critical 2 · major 1 · minor 0
**Reviewer:** reviewer agent
**Date:** 2026-12-03

## Summary

The expanded AvatarGroup documentation page (`projects/site/src/app/pages/docs/components/avatar-group.page.ts`), its five interactive demos, section prose, API table, and local SVG data-URI images satisfy the structural requirements of `FBK-024`, and CLI pre-checks confirm `suite: green`, `1/1` scenario coverage, valid TDD evidence (`T001`–`T003`), and no test weakening. However, verification fails on two critical findings and one major finding: the Accessibility demo places `aria-label` on a roleless `<med-avatar>` host so Chromium drops it from the accessibility tree (Constitution Article VI), `e2e/site/avatar-group-docs.spec.ts` omits real-browser overlap, `sm`/`lg`/`shape="square"`, inner `span` ring, and accessibility-tree assertions required by `FBK-024.S1` (Constitution Articles V and XI), and the page intro prose (`label="+2"`) contradicts the Overflow section while four new demos pass two-letter `label` codes that render single-character initials. Note that `git diff abb0287` also includes uncommitted working-tree files from the previously archived `enhance-avatar-parity`, `enhance-badge-parity`, and `enhance-tag-parity` changes alongside `enhance-avatar-group-parity`.

## Findings

### F-01 [critical] Scenario test omits layout overlap, `sm`/`lg`/`shape="square"`, visible `span` ring, and accessibility-tree assertions

**Where:** `e2e/site/avatar-group-docs.spec.ts:66-108` · `FBK-024.S1` / Constitution Articles V & XI
**Problem:** Constitution Article XI requires every test tagged `// @scenario FBK-024.S1` to assert each clause of the scenario, and Article V requires layout- and CSS-dependent behavior to be verified in a real browser. Several `FBK-024.S1` clauses are incomplete or checked on the wrong element in `e2e/site/avatar-group-docs.spec.ts`:
1. **Basic (`lines 66-74`):** Checks only `med-avatar-group` count `1`, `med-avatar` count `4`, and `toBeVisible()`, without asserting horizontal stacking/overlap via bounding boxes (`secondBox.x < firstBox.x + firstBox.width`, contrast `e2e/site/avatar-docs.spec.ts:106-108`). Removing `-ml-2.5` or stacking vertically still passes.
2. **Size (`lines 75-84`):** Checks only `smHeight < lgHeight` on the `.first()` avatar of each group and `not.toHaveClass(/rounded-full/)` on the `.first()` `lg` span. Two groups of `default`/`xl` or a missing `rounded-md` border-radius on `shape="square"` would still pass, and the remaining avatars in both groups are unchecked.
3. **Ring (`lines 92-98`):** Checks `med-avatar.ring-2` on the host element (`count(0)` vs `count(3)`), rather than checking the visible styled container `med-avatar > span` (`ring-2` class and computed `boxShadow` differing from `'none'`), and does not verify overlap in either group.
4. **Accessibility (`lines 100-108`):** Queries only the DOM attribute `med-avatar[aria-label*="more"]`, missing that Chromium drops `aria-label` on the roleless `generic` `<med-avatar>` host in the accessibility tree (see `F-02`).
5. **Overflow (`lines 85-91`):** Checks `.last()` has text `'+3'` without asserting that preceding member avatars are rendered (`count >= 2` / `toHaveCount(4)`).
**Fix:** With user authorization for the locked test file (`--allow-test-edit`), update `e2e/site/avatar-group-docs.spec.ts`:
- Assert horizontal overlap (`nextBox.x < prevBox.x + prevBox.width`) between adjacent `med-avatar` elements in Basic and Ring.
- In Size, assert all three `med-avatar > span` elements in group 0 have `size-8` (`32px` height) and `rounded-full`, and all three in group 1 have `size-12` (`48px` height), `rounded-md`, and a smaller computed `borderRadius` than group 0.
- In Overflow, assert `overflowDemo.locator('med-avatar-group med-avatar')` has count `4` and `.last()` has text `'+3'`.
- In Ring, assert group 0 `med-avatar > span` elements lack `ring-2` with computed `boxShadow === 'none'`, while all three `med-avatar > span` elements in group 1 carry `ring-2` with computed `boxShadow !== 'none'`.
- In Accessibility, assert `a11yGroup.getByRole('img', { name: /3 more team members/i })` (or `ariaSnapshot()`) confirms the overflow tile exposes its descriptive accessible name in the accessibility tree alongside `med-avatar[aria-label*="more"]`.

### F-02 [critical] Overflow tile `aria-label` in Accessibility demo lacks an ARIA role and is dropped in the browser accessibility tree

**Where:** `projects/site/src/app/pages/docs/components/demos/avatar-group-accessibility.demo.html:5-7`; `projects/site/src/content/docs/avatar-group-accessibility.txt:1` · `FBK-024.S1` / Constitution Article VI
**Problem:** `avatar-group-accessibility.demo.html:5-7` sets `aria-label="3 more team members"` directly on `<med-avatar severity="secondary" ...><ng-template #content><span class="text-xs font-medium">+3</span></ng-template></med-avatar>`, and `avatar-group-accessibility.txt:1` instructs users to add *"an explicit `aria-label` on `+N` overflow tiles so screen readers announce the full group context."* However, `AvatarComponent` (`projects/medra/ui/src/lib/avatar/avatar.component.ts:28-56`) defines no `ariaLabel` input and puts no ARIA `role` on the `<med-avatar>` host (`host: { class: 'inline-block' }`). Under WAI-ARIA 1.2, `aria-label` is prohibited on `generic` elements; running Playwright `ariaSnapshot()` against the built `projects/site/dist/analog/public/docs/components/avatar-group/index.html` yields `- group "Engineering team": - img "Camila Reis" - img "Diego Souza" - text: "+3"`, dropping `"3 more team members"` completely. This violates Constitution Article VI (*"correct ARIA roles and attributes"*).
**Fix:** Add `role="img"` to the overflow `<med-avatar>` in `projects/site/src/app/pages/docs/components/demos/avatar-group-accessibility.demo.html:5` (`<med-avatar role="img" severity="secondary" aria-label="3 more team members" ...>`, verified in Chromium `ariaSnapshot()` to expose `- img "3 more team members": "+3"`), and update `projects/site/src/content/docs/avatar-group-accessibility.txt:1` to document pairing `role="img"` with `aria-label` on custom `#content` overflow tiles.

### F-03 [major] Intro prose (`label="+2"`) contradicts Overflow prose, and new demos pass two-letter `label` codes that render single initials

**Where:** `projects/site/src/content/docs/avatar-group-intro.txt:3-4`; `projects/site/src/app/pages/docs/components/demos/avatar-group-basic.demo.html:5-6`; `projects/site/src/app/pages/docs/components/demos/avatar-group-size.demo.html:4-5,10-11`; `projects/site/src/app/pages/docs/components/demos/avatar-group-overflow.demo.html:5`; `projects/site/src/app/pages/docs/components/demos/avatar-group-ring.demo.html:4-5,10-11` · `REQ FBK-024` / `FBK-024.S1`
**Problem:** `AvatarComponent.initials` (`projects/medra/ui/src/lib/avatar/avatar.component.ts:66-74`) splits `label` on whitespace and takes only `parts[0][0]` and `parts[last][0]`. Consequently:
1. `projects/site/src/content/docs/avatar-group-intro.txt:3-4` on `/docs/components/avatar-group` still states *"a `+2 more` tile is just a regular `med-avatar` with `label="+2"`"*, which renders `"+"` instead of `"+2"` and directly contradicts `projects/site/src/content/docs/avatar-group-overflow.txt:1` (`<ng-template #content>+N</ng-template>`) below it.
2. In the four newly added demos, single-word `label` strings (`label="JS"`, `label="AL"`, `label="MP"`, `label="CR"`) render single characters (`"J"`, `"A"`, `"M"`, `"C"`) in the built output (`projects/site/dist/analog/public/docs/components/avatar-group/index.html:54,63,77,88`) with abbreviated `aria-label` attributes (`"JS"`, `"AL"`, `"MP"`, `"CR"`).
**Fix:** Update `projects/site/src/content/docs/avatar-group-intro.txt:3-4` to match `avatar-group-overflow.txt` (`<ng-template #content>+N</ng-template>` instead of `label="+2"`), and replace single-word `label` codes (`"JS"`, `"AL"`, `"MP"`, `"CR"`) across the four `avatar-group-*.demo.html` files with two-word names (e.g., `"Julia Silva"`, `"Ana Lima"`, `"Marcos Paulo"`, `"Camila Reis"`) so two-letter initials and full names render.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `FBK-024` | Page wiring and TOC in `projects/site/src/app/pages/docs/components/avatar-group.page.ts:29-138`, five demos in `projects/site/src/app/pages/docs/components/demos/avatar-group-*.demo.*`, local SVG data URIs in `projects/site/src/app/pages/docs/components/demos/avatar-demo-images.ts:1-16`, section prose in `projects/site/src/content/docs/avatar-group-*.txt`, API table in `projects/site/src/content/api/avatar-group.json:1-9`, tasks `T001`–`T003` (`docs/changes/enhance-avatar-group-parity/tasks.md:7-12`), and CLI pre-checks (`suite: green`, `1/1` scenario cited, valid TDD evidence, no test weakening); fails Constitution Articles V, VI, and XI and `FBK-024.S1` due to `F-01` and `F-02` (plus `F-03`). | partial |
