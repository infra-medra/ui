# Tasks: polish-icon-alignment-and-float-label

> A `[TEST]` task locks its test files when it is checkpointed red. Write every case of its scenarios before that checkpoint; editing a locked file afterwards needs the user's explicit authorization (`medra task done … --allow-test-edit --reason`).

## Phase 1: IconComponent, Checkbox & FloatLabel

- [x] T001 [TEST] [ICO-001] Update `icon.component.spec.ts` for `[--fa-display:inline-flex]`, `justify-center`, and `text-[length:var(--icon-size,1em)]` in `projects/medra/ui/src/lib/icon/icon.component.spec.ts` — verify: `npx jest projects/medra/ui/src/lib/icon/icon.component.spec.ts`
  - evidence red 2026-12-03: `npx jest projects/medra/ui/src/lib/icon/icon.component.spec.ts` exit 1 — "✓ accepts a camelCase name equivalent to the kebab-case one (12 ms) | ✓ is decorative by default (aria-hidden) and becomes role=img only with ariaLabel (14 ms) | ✓ merges the consumer class with the default size via mergeClasses (10 ms)"
- [x] T002 [ICO-001] after T001 Update `IconComponent` host and `fontIconClasses` in `projects/medra/ui/src/lib/icon/icon.component.ts`, `CheckboxComponent` `ICON_SIZE_CLASS` in `projects/medra/ui/src/lib/checkbox/checkbox.component.ts`, `RatingComponent` half-star overlay in `projects/medra/ui/src/lib/rating/rating.component.ts`, and `FloatLabelComponent` / `FloatLabelTextDirective` spacing in `projects/medra/ui/src/lib/float-label/` (plus `float-label.component.spec.ts`, `checkbox.component.spec.ts`, `rating.component.spec.ts`) — verify: `npx jest projects/medra/ui/src/lib/icon/icon.component.spec.ts projects/medra/ui/src/lib/checkbox/checkbox.component.spec.ts projects/medra/ui/src/lib/float-label/float-label.component.spec.ts projects/medra/ui/src/lib/rating/rating.component.spec.ts`
  - evidence green 2026-12-03: `npx jest projects/medra/ui/src/lib/icon/icon.component.spec.ts projects/medra/ui/src/lib/checkbox/checkbox.component.spec.ts projects/medra/ui/src/lib/float-label/float-label.component.spec.ts projects/medra/ui/src/lib/rating/rating.component.spec.ts` exit 0

## Phase 2: DataTable Frozen Rows & Browser Verification

- [x] T003 [ICO-001] after T001 Fix `DataTableComponent` top frozen rows sticky gap/opacity in `projects/medra/ui/src/lib/data-table/data-table.component.ts` and add a real-browser Playwright regression test in `e2e/site/data-table-frozen.spec.ts` — verify: `npx playwright test e2e/site/data-table-frozen.spec.ts e2e/site/button-docs.spec.ts e2e/site/split-button-docs.spec.ts e2e/site/checkbox-docs.spec.ts e2e/site/float-label-docs.spec.ts --project=site --workers=2 --reporter=list`
  - evidence green 2026-12-03: `npx playwright test e2e/site/data-table-frozen.spec.ts e2e/site/button-docs.spec.ts e2e/site/split-button-docs.spec.ts e2e/site/checkbox-docs.spec.ts e2e/site/float-label-docs.spec.ts e2e/site/rating-docs.spec.ts --project=site --workers=2 --reporter=list` exit 0
