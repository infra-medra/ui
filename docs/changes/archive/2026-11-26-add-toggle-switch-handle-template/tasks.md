# Tasks: add-toggle-switch-handle-template

- [x] T001 [TEST] [CHO-099] Add unit tests for `#handle` template in `projects/medra/ui/src/lib/toggle-switch/toggle-switch.component.spec.ts` — verify: `npx jest projects/medra/ui/src/lib/toggle-switch/toggle-switch.component.spec.ts`
  - evidence red 2026-11-26: npx jest projects/medra/ui/src/lib/toggle-switch/toggle-switch.component.spec.ts
- [x] T002 [after T001] Implement `handleTemplate` and `ToggleSwitchHandleContext` in `projects/medra/ui/src/lib/toggle-switch/toggle-switch.component.ts` and export from `projects/medra/ui/src/public-api.ts` — verify: `npx jest projects/medra/ui/src/lib/toggle-switch/toggle-switch.component.spec.ts`
  - evidence green 2026-11-26: `npx jest projects/medra/ui/src/lib/toggle-switch/toggle-switch.component.spec.ts` exit 0
- [x] T003 [after T002] Add `Template` (`example-template`) docs, demo, `.changeset/toggle-switch-handle-template.md`, and E2E coverage in `e2e/site/toggle-switch-docs.spec.ts` — verify: `npm run build:site && npx playwright test --reporter=list --project=site e2e/site/toggle-switch-docs.spec.ts`
  - evidence manual 2026-11-26: npm run build:site exited 0 and toggle-switch-docs.spec.ts passed
