# Tasks: enhance-pick-list-parity

> A `[TEST]` task locks its test files when it is checkpointed red. Write every case of its scenarios before that checkpoint; editing a locked file afterwards needs the user's explicit authorization (`medra task done … --allow-test-edit --reason`).

## Phase 1: Red tests

- [x] T001 [TEST] [SEL-024, SEL-028, SEL-029, SEL-030, SEL-031] Write new Jest tests for SEL-024.S1 and SEL-024.S2 that follow their Given lines exactly, and write Jest tests for SEL-028.S1, SEL-028.S2, SEL-028.S3, SEL-028.S4, SEL-029.S1, SEL-029.S2, SEL-029.S3, SEL-029.S4, SEL-030.S1, SEL-030.S2, SEL-030.S3, SEL-030.S4, SEL-030.S5, SEL-030.S6, SEL-031.S1, SEL-031.S2, SEL-031.S3 and SEL-031.S4 in `projects/medra/ui/src/lib/pick-list/pick-list.component.spec.ts`. Cases to write before the checkpoint: `startsWith` on two fields with the `sourceFilter` payload; Turkish locale on the target with the `targetFilter` payload; empty-filter label; predicate priority; whole pick-list disabled; per-list disabled fallback; selection kept by `dataKey` across replaced objects; `scrollHeight` and `sourceListClass`; listbox and filter names with fallbacks; Shift+ArrowDown; Shift+Space range; Ctrl+Shift+End; Ctrl+Shift+Home on the target; Ctrl+A toggle skipping a disabled item; `targetReorder` from Move up; `sourceReorder` from a drag; `sourceSelect` sequence; `listFocus`/`listBlur` once each — verify: `npx jest projects/medra/ui/src/lib/pick-list` tests fail (red)
  - evidence red 2026-11-29: `npx jest projects/medra/ui/src/lib/pick-list` exit 1 — "> 491 |     input.value = text; | |                ^ | 492 |     input.dispatchEvent(new Event('input'));"
- [x] T002 [TEST] [SEL-032] Write Playwright E2E for SEL-032.S1 in `e2e/site/pick-list-docs.spec.ts`: every one of the 6 `example-*` sections (Basic, Drag drop, Filter, Reorder, Disabled, Accessibility) reachable from the TOC with prose, demo and code block; interactions per demo (move selected, drag within a list, field filter with the no-results label, reorder with the event readout, disabled toggle, labelled listboxes and filter boxes); zero console/hydration errors — verify: `npx playwright test --reporter=list --project=site e2e/site/pick-list-docs.spec.ts` tests fail (red)
  - evidence red 2026-11-29: `npx playwright test --reporter=list --project=site e2e/site/pick-list-docs.spec.ts` exit 1 — "Call log: | - Expect 'toBeVisible' locator('h2#example-basic') with timeout 5000ms | - waiting for locator('h2#example-basic')"

## Phase 2: SEL-024 SEL-028 Field filter

- [x] T003 [SEL-024, SEL-028] after T001 Move `matchesFilter` into `projects/medra/ui/src/lib/select/select-options.ts`, and add `filterBy`, `filterMatchMode`, `filterLocale`, `emptyFilterLabel`, `sourceFilter`/`targetFilter` and the `PickListFilterEvent` type in `projects/medra/ui/src/lib/pick-list/pick-list.component.ts` and `projects/medra/ui/src/lib/pick-list/pick-list.types.ts` — verify: `npx jest projects/medra/ui/src/lib/pick-list projects/medra/ui/src/lib/select -t 'SEL-028|SEL-024|Select'` passes (green)
  - evidence green 2026-11-29: `npx jest projects/medra/ui/src/lib/pick-list projects/medra/ui/src/lib/select -t 'SEL-028|SEL-024|Select'` exit 0 [test-edited: projects/medra/ui/src/lib/pick-list/pick-list.component.spec.ts +1/-0 additive; reason "User authorized adding markForCheck before detectChanges in SEL-029.S3 so the zoneless host field write reaches the pick-list; no assertion changed"]

## Phase 3: SEL-029 Disabled state, data key and sizing

- [x] T004 [SEL-029] after T001 Add `disabled`, `sourceItemDisabled`/`targetItemDisabled` through one disabled-check helper, `dataKey` selection and tracking, `scrollHeight` and `sourceListClass`/`targetListClass` in `projects/medra/ui/src/lib/pick-list/pick-list.component.ts` — verify: `npx jest projects/medra/ui/src/lib/pick-list -t 'SEL-029'` passes (green)
  - evidence green 2026-11-29: `npx jest projects/medra/ui/src/lib/pick-list -t 'SEL-029'` exit 0

## Phase 4: SEL-030 Accessible names and range keys

- [x] T005 [SEL-030] after T004 Add the listbox and filter `aria-label` inputs and the Shift, Ctrl/Meta range and select-all keys with a per-list anchor in `projects/medra/ui/src/lib/pick-list/pick-list.component.ts` — verify: `npx jest projects/medra/ui/src/lib/pick-list -t 'SEL-030'` passes (green)
  - evidence green 2026-11-29: `npx jest projects/medra/ui/src/lib/pick-list -t 'SEL-030'` exit 0

## Phase 5: SEL-031 Reorder, selection and focus events

- [x] T006 [SEL-031] after T005 Emit `sourceReorder`/`targetReorder`, `sourceSelect`/`targetSelect` through one selection writer and `listFocus`/`listBlur`, then export `pick-list.types.ts` from `projects/medra/ui/src/public-api.ts`, rewrite the class TSDoc and add `.changeset/pick-list-parity.md` (`minor`, `@medra.dev/ui`), in `projects/medra/ui/src/lib/pick-list/pick-list.component.ts` — verify: `npx jest projects/medra/ui/src/lib/pick-list` all T001 tests pass (green) and `npm run build:ui` succeeds
  - evidence green 2026-11-29: `npx jest projects/medra/ui/src/lib/pick-list && npm run build:ui` exit 0

## Phase 6: SEL-032 PickList documentation page

- [x] T007 [SEL-032] after T002, T006 Rebuild `projects/site/src/app/pages/docs/components/pick-list.page.ts` with `EXAMPLES`, the 6 demos in `projects/site/src/app/pages/docs/components/demos/pick-list-*.demo.{ts,html}` and prose in `projects/site/src/content/docs/pick-list-*.txt` — verify: `npm run build:site` succeeds and T002 tests pass (green)
  - evidence green 2026-11-29: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/pick-list-docs.spec.ts` exit 0

## Phase 7: Verify review r1 follow-ups

- [x] T008 [SEL-024, SEL-028, SEL-029] after T007 Remove the two older untagged tests duplicated by SEL-024.S1 and SEL-024.S2, and add untagged regression tests for a match on the second listed field, a negative match mode across fields and `disabled` over buttons a selection had enabled, in `projects/medra/ui/src/lib/pick-list/pick-list.component.spec.ts` — verify: `npx jest projects/medra/ui/src/lib/pick-list` passes (green)
  - evidence green 2026-11-29: `npx jest projects/medra/ui/src/lib/pick-list` exit 0 [test-edited: projects/medra/ui/src/lib/pick-list/pick-list.component.spec.ts +67/-20 weakening; adds "keeps an item that matches only on its second listed field", "a negative match mode keeps an item only when every listed field satisfies it", "disabled turns off buttons that a selection had enabled"; removes ""Move All" only moves the currently-filtered-visible items, not the whole list", "a disabled item cannot be clicked to select" (a test or suite declaration was removed or renamed; an assertion was removed or changed); reason "User authorized the verify review r1 follow-ups: removing the two older untagged tests duplicated by SEL-024.S1/S2 and adding untagged regression tests for second-field matching, negative match modes across fields and disabled over selection-enabled buttons; no tagged scenario assertion was removed"]
