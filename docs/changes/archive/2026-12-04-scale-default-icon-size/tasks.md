# Tasks: scale-default-icon-size

> In `tdd` mode: A `[TEST]` task locks its test files when it is checkpointed red. Write every case of its scenarios before that checkpoint; editing a locked file afterwards needs the user's explicit authorization (`medra task done … --allow-test-edit --reason`).

## Phase 1: ICO-004 Proportional default icon size and button size scaling

- [x] T001 [TEST] [ICO-004] Update/add unit tests for `ICO-004.S1` (`1rem` default `--icon-size` fallback in `icon.component.spec.ts` and `icon-field.component.spec.ts`, button `[--icon-size:...]` per size in `button.styles.spec.ts`, and `size-4` on paginator navigation icons in `paginator.component.spec.ts`) — verify: tests fail (red)
  - evidence red 2026-12-04: `npx jest projects/medra/ui/src/lib/icon/icon.component.spec.ts projects/medra/ui/src/lib/icon-field/icon-field.component.spec.ts projects/medra/ui/src/lib/button/button.styles.spec.ts projects/medra/ui/src/lib/paginator/paginator.component.spec.ts` exit 1 — "66 |     ['lg', '[--icon-size:1.25rem]'], | 67 |   ] as const)('size=%s scopes --icon-size via %s [ICO-004.S1]', (size, expectedClass) => { | > 68 |     expect(buttonVariants({ size })).toContain(expectedClass);"
- [x] T002 [ICO-004] after T001 Update `--icon-size: 1rem` in `tailwind-theme-medraui.css` and `icon.component.ts`, add `[--icon-size:...]` per size in `button.styles.ts`, add `size-4` to `paginator.component.ts` navigation icons, and update `--icon-size: 1rem` in site docs — verify: Jest specs pass (green)
  - evidence green 2026-12-04: `npx jest projects/medra/ui/src/lib/icon/icon.component.spec.ts projects/medra/ui/src/lib/icon-field/icon-field.component.spec.ts projects/medra/ui/src/lib/button/button.styles.spec.ts projects/medra/ui/src/lib/paginator/paginator.component.spec.ts` exit 0 [test-edited: projects/medra/ui/src/lib/paginator/paginator.component.spec.ts +2/-0 additive; reason "Enable showFirstLastIcon input in new ICO-004.S1 test so First/Last buttons render"]
