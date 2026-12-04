# Review: enhance-card-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 2 · minor 4
**Reviewer:** reviewer agent
**Date:** 2026-12-02

## Summary

All seven scenarios have tagged tests that assert their Given/Then clauses, with defaults left unset where the scenarios rely on them. TDD evidence is complete: T001/T002 are red and T003/T004 are green. The suite is reported green, and nothing outside the proposal's scope was changed. No finding is critical. The most important finding is F-01: the new header query, like the existing footer query, also matches the slots of a nested card. A card that contains another card with a header or footer therefore renders empty header and footer regions, which breaks the CNT-001 "SHALL NOT render a header region or a footer region when none is provided" clause outside the tested scenarios. The Advanced demo's avatar and tags also fail text contrast in light and dark mode (F-02).

## Findings

### F-01 [major] Outer card renders empty header and footer regions when a nested card has them

**Where:** `projects/medra/ui/src/lib/card/card.component.ts:111-114` · CNT-001
**Problem:** `contentChild(CardHeaderDirective)` and `contentChild(CardFooterDirective)` use the default `descendants: true`. They therefore also match `medCardHeader`/`medCardFooter` elements that belong to a `med-card` nested in the outer card's body. I confirmed this with a throwaway probe outside the repo, which I deleted afterwards. In `<med-card><p>outer</p><med-card><div medCardHeader>h</div><p>inner</p><div medCardFooter>f</div></med-card></med-card>`, the outer surface renders 3 children: an empty header `div`, the body, and an empty `border-surface-200 border-t … px-4 py-3` footer `div`. The outer card has no header or footer content, so this breaks the delta's "SHALL NOT render … a header region or a footer region when none is provided". The site already nests cards (`card-accessibility.demo.html`), so this composition is realistic. The footer half of the bug predates this change (the old `footerClass()` drew the divider in the same case). The header half is new, and the delta now makes both a SHALL. The same leak affects `titleContent`/`subtitleContent`: a nested card's `medCardTitle` hides the outer card's plain `title`.
**Fix:** Pass `{ descendants: false }` to the four `contentChild` queries. The slots are direct children of `med-card`, which is also all `ng-content select` projects. Add a unit case with a nested card that has a header and footer, and assert that the outer surface has only its body region. `card-layout.spec.ts` is locked after T001, so put the case in `card.component.spec.ts` or a new spec file, or use `medra task done … --allow-test-edit --reason` with the user's authorization.

### F-02 [major] Advanced demo: avatar initials and tags fail text contrast in light and dark mode

**Where:** `projects/site/src/app/pages/docs/components/demos/card-advanced.demo.html:11,18-19` · CNT-103, Constitution Article VI
**Problem:** `med-avatar severity="warn"` renders white `text-lg font-medium` initials ("HB", which is not large text) on `bg-warn-500` / `dark:bg-warn-400` (`avatar.component.ts:79`, `button.styles.ts:97`). That is about 2.15:1 in light mode and 1.67:1 in dark mode, against 4.5:1 required. The tags render white `text-xs font-medium` on `FILLED_SEVERITY_CLASSES`:
- success: green-500, about 2.28:1 light; green-600, about 3.30:1 dark
- info: sky-500, about 2.77:1 light; sky-600, about 4.10:1 dark

All four fail WCAG 1.4.3 (ratios use the Tailwind palette hex values). The plan's Accessibility section takes "the avatar and tags use their components' colors" as the contrast check, but those colors do not pass. The avatar's `aria-label` gives it a name, but that does not fix the visible-text contrast.
**Fix:** Override the colors in the demo through each component's `class` input, which goes through `mergeClasses`:
- Avatar: `class="text-surface-950"` on `med-avatar`, which gives about 9.4:1 on warn-500 and about 12.1:1 on warn-400.
- Tags: `class="bg-success-700 dark:bg-success-700"` (about 5.0:1) and `class="bg-info-700 dark:bg-info-700"` (about 5.9:1).

Either way, check the result in both modes.

### F-03 [minor] Library-wide filled palette fails contrast; the new demos inherit it

**Where:** `projects/medra/ui/src/lib/button/button.styles.ts:24,70,92-101` · Constitution Article VI (pre-existing, out of this change's scope)
**Problem:** These library-wide contrast failures appear in the new demos:
- Primary filled `medButton` (Upgrade, Sign in, Website) uses white text on `bg-brand-500` (teal-500), about 2.49:1.
- The outlined-secondary focus ring (`ring-surface-400`, the Call button) is about 2.56:1 against the white card, below the 3:1 non-text minimum.
- No `SOLID_SEVERITY_BG` entry passes with white text in both modes. `secondary` reaches about 4.76:1 in light but about 2.56:1 in dark, and `contrast` in dark is white on `surface-0`.

This change did not introduce these problems, and fixing them is outside its proposal scope.
**Fix:** Do not fix this here. Record a backlog item under `roadmap/` for the filled, solid and focus-ring severity palette, so later parity changes stop inheriting the failure.

### F-04 [minor] Changeset understates the effect on consumers who do not import the slot directives

**Where:** `.changeset/card-parity.md:5`; `projects/medra/ui/src/lib/card/card.component.ts:49-54,86-90`
**Problem:** Before this change, `medCardHeader` content was projected whether or not `CardHeaderDirective` was imported. `medCardFooter` content was also projected, just without the divider. Now both regions sit behind `@if` on a directive query. A consumer who uses the attribute without importing the directive loses that content with no compile error. I confirmed this with the same throwaway probe: with only `CardComponent` imported, neither the header nor the footer marker is in the DOM. The changeset says "import them wherever `medCardHeader` and `medCardFooter` are used" but does not say that the content is otherwise not rendered. A `minor` bump is correct under Article X, and the toolbar change followed the same precedent. In-repo usages are safe:
- every site demo imports the directives it uses
- both card spec files import them
- the showcase imports `CardFooterDirective` (`projects/showcase/src/app/app.ts:21,226`)

Separately, the showcase uses `medCardTitle`/`medCardSubtitle` without importing `CardTitleDirective`/`CardSubtitleDirective` (`projects/showcase/src/app/app.html:1108,1113`). That gap predates this change and only costs the body's `mt-3`.
**Fix:** Reword the last sentence of the changeset, for example: "Without `CardHeaderDirective` and `CardFooterDirective` imported, `medCardHeader` and `medCardFooter` content is no longer rendered, so import them wherever those attributes are used." Optionally, also import the two missing directives in the showcase.

### F-05 [minor] E2E asserts some CNT-103.S1 "And" clauses only by visible text

**Where:** `e2e/site/card-docs.spec.ts:40,50,74-75` · CNT-103.S1, Constitution Article XI
**Problem:** Three clauses are only partly asserted:
- "Basic shows a titled card with a footer note": the test checks `getByText('Cancel anytime')` anywhere in the demo, not that the note is in the footer region.
- "two tags as the subtitle": the test checks that two texts are visible, not that they are `med-tag` elements placed as the subtitle.
- "each section … shows its prose": the test checks the total `app-prose` count, not one prose block per section.

All of these pass today, but they would not catch a regression that moves the content.
**Fix:** Scope the assertions:
- Basic: assert that the note's closest `div.border-t` exists.
- Advanced: count `med-tag` inside the element right after the title.
- Prose: assert that each `h2#example-*` is followed by an `app-prose`.

The file is locked after T002, so this needs `--allow-test-edit` with the user's authorization. Otherwise, carry it as a lesson.

### F-06 [minor] `card.directives.ts` TSDoc no longer describes what the directives control

**Where:** `projects/medra/ui/src/lib/card/card.directives.ts:3-12`
**Problem:** The comment says the `contentChild()` detection exists "so the footer's border/padding isn't drawn for a footer-less card". The detection now decides whether the header and footer regions render at all, so importing the directive is now required. The rewritten `card.component.ts` TSDoc is accurate, including the import requirement, the `pt-12` behavior and the role guidance. The directive file now disagrees with it.
**Fix:** Change the comment to say that the header and footer regions, and the title/subtitle fallbacks, depend on the directive being matched, and that the directive must be imported where its attribute is used.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `CNT-001` | `card-layout.spec.ts:83-167` (S1–S6). S1 and S2 render `CardComponent` with `titleLevel` unset. S3 uses a body-only host and an all-regions host and checks region order, divider and padding. S4 sets `title` and asserts the projected title replaces it. S5 asserts `relative`, `pt-12` + `p-4`, `py-4` without `py-3` with `px-4` and `border-t`. S6 asserts `['H2']`, then `['H5']`. T001 red, T003 green. The nested-card case is outside the scenarios (F-01). | met |
| `CNT-103` | `e2e/site/card-docs.spec.ts:14-87` covers the five TOC anchors, the demo per section, the code-block count, the Footer upgrade, the Form sign-in, the avatar overlapping the banner edge, 48px body `padding-top`, the region named "Storage usage", and the level-4 "Recent uploads" heading. T002 red, T004 green. Some clauses are only partly scoped (F-05). | met |
