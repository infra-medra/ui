# Review: default-fontawesome-icons — verify

**Stage:** verify
**Verdict:** fail
**Counts:** critical 1 · major 3 · minor 1
**Reviewer:** reviewer agent
**Date:** 2026-12-03

## Summary

The unit suite passes (`npm test` exit 0, 5/5 scenarios covered in `icon.component.spec.ts`), `heroicons` exports and generated bundles are removed, and `build:ui` plus `build:showcase` build cleanly. However, `projects/site/src/content/docs/icon-intro.txt` was modified in this change while remaining in Portuguese, violating Constitution Article VII (`docs/constitution.md:54`) with `Complexity Tracking: None` in `plan.md`. Three major gaps also remain: `T009` only ran 7 of 135 `e2e/site/*.spec.ts` files, three component specs contain vacuous assertions still checking legacy Heroicons names, and published API/doc files still advertise `'x-mark'`, `'user'`, and `'chevron-down'` defaults.

## Findings

### F-01 [critical] Constitution Article VII violation in modified `icon-intro.txt`

**Where:** `projects/site/src/content/docs/icon-intro.txt:1-28` · Constitution Article VII / T008
**Problem:** Constitution Article VII (`docs/constitution.md:54`) mandates: `"All text in source files MUST be English (comments, TSDoc, identifiers, test descriptions, log messages, CSS comments, changelog and changeset entries); only files under roadmap/ MAY be written in Portuguese."` `plan.md` records `Complexity Tracking: None`, yet `projects/site/src/content/docs/icon-intro.txt` (outside `roadmap/` and modified by `T008` on lines 8 and 12 from `6.5.2` to `7.3.1`) is written entirely in Portuguese (for example line 1 `"O componente Icon renderiza ícones de três formas complementares no ecossistema Medra UI:"` and line 22 `"Essa abordagem não requer pacotes npm no \`package.json\` e resulta em 0 KB de impacto no seu bundle JavaScript."`). In addition, lines 24–28 (`"Ícones SVG Registrados"`, `"Definições Diretas de Ícones SVG"`) still instruct consumers to use `provideIcons(...)` with `outline`, `solid`, `mini`, or `micro` variants.
**Fix:** Rewrite `projects/site/src/content/docs/icon-intro.txt` in English and update lines 24–28 to match the current `IconRegistry` / custom SVG / Font Awesome CSS class model instead of removed Heroicons variants and `provideIcons(...)`.

### F-02 [major] Incomplete `T009` site E2E verification evidence

**Where:** `docs/changes/default-fontawesome-icons/tasks.md:29-30` · T009
**Problem:** `T009` requires running `npx playwright test --project=site` and verifying that `"all site E2E specs pass with zero [med-icon] console warnings"`. The recorded `evidence green` only ran 7 of the 135 files in `e2e/site/*.spec.ts` (`avatar-docs.spec.ts`, `breadcrumb-docs.spec.ts`, `carousel-docs.spec.ts`, `confirm-dialog-docs.spec.ts`, `image-docs.spec.ts`, `message-docs-icons.spec.ts`, `paginator-docs.spec.ts`), leaving 128 spec files unverified by the task record. During review, executing 18 additional site specs (`confirm-popup-docs.spec.ts`, `data-table-column-templates.spec.ts`, `inline-message-docs.spec.ts`, `search.spec.ts`, `tabs-docs.spec.ts`, `tree-docs.spec.ts`, `meter-group-docs.spec.ts`, `chip-docs.spec.ts`, `tag-docs.spec.ts`, `overlay-badge-docs.spec.ts`, `badge-docs.spec.ts`, `avatar-group-docs.spec.ts`, `toast-docs.spec.ts`, `select-button-docs.spec.ts`, `accordion-docs.spec.ts`, `icon-field-docs.spec.ts`, `getting-started.spec.ts`, `timeline-docs.spec.ts`) passed 29/29 tests with zero `[med-icon]` warnings, while 110 site E2E files remain unrun against the post-change code.
**Fix:** Run the full `npx playwright test --project=site` suite across all 135 `e2e/site/*.spec.ts` files, confirm zero failures and zero `[med-icon]` console warnings, and record the full command result in `T009` `evidence green`.

### F-03 [major] Vacuous negative unit assertions still query legacy Heroicons names

**Where:** `projects/medra/ui/src/lib/avatar/avatar.component.spec.ts:257`, `projects/medra/ui/src/lib/image/image-preview.spec.ts:222`, `projects/medra/ui/src/lib/data-table/data-table-responsive-stack.spec.ts:350` · ICO-001
**Problem:** Three negative assertions still query removed Heroicons default names that are no longer emitted, so each assertion passes even if the component unexpectedly renders its default icon:
1. `avatar.component.spec.ts:252-257` (`FBK-009.S3`) asserts `expect(fixture.nativeElement.querySelector('med-icon[name="user"]')).toBeNull()` while `avatar.component.ts:52` defaults `icon` to `'fa-solid fa-user'`.
2. `image-preview.spec.ts:218-222` (`CNT-020.S9`) asserts `expect(button.querySelector('med-icon[name="magnifying-glass-plus"]')).toBeNull()` while `image.component.ts:98` renders the default indicator as `<med-icon name="fa-solid fa-magnifying-glass-plus" class="size-6" />`.
3. `data-table-responsive-stack.spec.ts:350` asserts `expect(root.querySelectorAll('tbody med-icon[name="bars-3"]')).toHaveLength(0)` while `data-table.component.ts:530` renders the reorder handle as `<med-icon name="fa-solid fa-bars" class="size-4" />`.
**Fix:** Update the three selectors to `'med-icon[name="fa-solid fa-user"]'`, `'med-icon[name="fa-solid fa-magnifying-glass-plus"]'`, and `'tbody med-icon[name="fa-solid fa-bars"]'` (and update the `FBK-009.S3` test title at `avatar.component.spec.ts:252` from `user` to `fa-solid fa-user`).

### F-04 [major] Published API JSON, TSDoc, and site docs advertise legacy Heroicons defaults

**Where:** `projects/medra/ui/src/lib/message/message.component.ts:94`, `projects/site/src/content/api/message.json:56`, `projects/medra/ui/src/lib/avatar/avatar.component.ts:11`, `projects/site/src/content/docs/avatar-intro.txt:3`, `projects/site/src/content/docs/accordion-events.txt:4-5` · ICO-001 / T008
**Problem:** Public-facing API documentation and site docs still state that component icon inputs default to legacy Heroicons names instead of the implemented Font Awesome defaults:
1. `message.component.ts:94-95` documents `closeIcon` as `Default: 'x-mark'.` and `projects/site/src/content/api/message.json:56` publishes `"description": "Icon name for the close button. Default: `'x-mark'`."`, while line 95 sets `input('fa-solid fa-xmark')`.
2. `avatar.component.ts:11` states ``icon (default `'user'`)`` and `projects/site/src/content/docs/avatar-intro.txt:3` states ``(defaulting to `'user'`)``, while `avatar.component.ts:52` sets `input<string>('fa-solid fa-user')`.
3. `projects/site/src/content/docs/accordion-events.txt:4-5` states ``(both default `'chevron-down'`)`` and ``(like `'plus'`/`'minus'` here)``, while `accordion.component.ts:55-56` sets `'fa-solid fa-chevron-down'` and the demo uses `'fa-solid fa-plus'` / `'fa-solid fa-minus'`.
**Fix:** Update the TSDoc comments in `message.component.ts:94` and `avatar.component.ts:11`, regenerate `projects/site/src/content/api/message.json` (and any affected API JSON), and update `avatar-intro.txt:3` and `accordion-events.txt:4-5` to the `'fa-solid fa-*'` defaults and example names.

### F-05 [minor] Residual Heroicons names in comments, CSS notes, test titles, and showcase labels

**Where:** `projects/medra/ui/src/lib/icon-field/icon-field.component.ts:5`, `projects/medra/ui/src/lib/tag/tag.component.ts:11`, `projects/medra/ui/src/lib/chip/chip.component.ts:42`, `projects/medra/ui/src/lib/data-table/data-table.component.ts:299`, `projects/medra/ui/src/lib/image/image-preview.component.ts:29`, `projects/medra/ui/src/styles/tailwind-theme-medraui.css:202`, `projects/medra/ui/src/lib/message/message-parity.spec.ts:182`, `projects/medra/ui/src/lib/chip/chip.component.spec.ts:218`, `projects/showcase/src/app/app.html:1523,1580` · ICO-001 / T008
**Problem:** Several non-API comments, spec descriptions, and showcase captions still reference removed Heroicons names or conventions (`magnifying-glass` in `icon-field.component.ts:5`, `Heroicons name` in `tag.component.ts:11`, `x-mark` in `chip.component.ts:42` and `app.html:1580`, `bars-3` in `data-table.component.ts:299`, `arrow-path` in `image-preview.component.ts:29` whereas lines 57 and 72 render `fa-solid fa-arrows-rotate`, `Heroicons icon wrapper` in `tailwind-theme-medraui.css:202`, `plus/minus` in `app.html:1523` where lines 1525–1526 pass `fa-solid fa-plus`/`fa-solid fa-minus`, and `x-mark` in the `it(...)` titles at `message-parity.spec.ts:182` and `chip.component.spec.ts:218`).
**Fix:** Update these comments, CSS note, showcase captions, and test descriptions to reference the Font Awesome class names (`fa-solid fa-*`).

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `ICO-001` | `projects/medra/ui/src/lib/icon/icon.component.spec.ts:267,293,307` (`ICO-001.S1..S3`), `tasks.md` `T001`–`T009`, `npm test` (`suite: green`), `npm run build:ui && npm run build:showcase` (exit 0), plus 18 site E2E specs (29/29 passed, 0 `[med-icon]` warnings); incomplete full `--project=site` E2E run (`F-02`), three vacuous legacy assertions (`F-03`), and stale public docs/API JSON (`F-04`) | partial |
| `ICO-002` | `projects/medra/ui/src/lib/icon/icon.component.spec.ts:327,350` (`ICO-002.S1..S2`), `projects/medra/ui/src/lib/icon/icon-registry.ts`, `projects/medra/ui/src/lib/icon/icons/custom.ts`, `tasks.md` `T001`–`T009`, `npm test` (`suite: green`) | met |
