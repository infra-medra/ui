# Review: add-toggle-switch-handle-template — verify

**Stage:** verify
**Verdict:** fail
**Counts:** critical 2 · major 2 · minor 0
**Reviewer:** reviewer agent
**Date:** 2026-11-26

## Summary

Verification fails with 2 critical and 2 major findings. Most importantly, this `full`-track change has no delta spec under `docs/changes/add-toggle-switch-handle-template/specs/`, leaving `medra coverage` at `0/0` scenarios and bypassing Constitution Articles V and XI; in addition, custom `#handle` content inside the `bg-white` thumb lacks a foreground color token and fails dark-mode contrast under `.dark` (Constitution Article II). Note also that the uncommitted git diff from `c205169` includes files from the previously archived `document-toggle-switch-parity` change.

## Findings

### F-01 [critical] Missing delta specification for `form-choice-inputs` on a `full`-track change

**Where:** `docs/changes/add-toggle-switch-handle-template/proposal.md:31-33` · `form-choice-inputs`
**Problem:** `.medra.yaml:3` sets `track: full` (upgraded from `fast` at `.medra.yaml:29-33` because the change adds a new public `#handle` template API) and `proposal.md:31-33` lists `form-choice-inputs (add handle template requirement)`, yet `docs/changes/add-toggle-switch-handle-template/specs/` does not exist. Because `proposal.md` used a bullet list instead of the required Capabilities table, `medra validate --stage proposal` missed the missing delta file, resulting in empty `## Touched Requirements`, `0/0` scenarios in `medra coverage`, zero `REQ`/`Scenario` citations in `tasks.md:3-8`, untagged tests in `projects/medra/ui/src/lib/toggle-switch/toggle-switch.component.spec.ts:152-177` and `e2e/site/toggle-switch-docs.spec.ts:77-81` (violating Constitution Articles V and XI), and nothing for `medra archive` to merge into `docs/specs/form-choice-inputs/spec.md` (`REQ CHO-005`).
**Fix:** Convert `## Capabilities` in `docs/changes/add-toggle-switch-handle-template/proposal.md` into the Capabilities table (`form-choice-inputs | modified | ...`), add `docs/changes/add-toggle-switch-handle-template/specs/form-choice-inputs/spec.md` specifying the `#handle` requirement and concrete Given/When/Then scenarios, and tag the Jest unit test and Playwright E2E test with those scenario IDs.

### F-02 [critical] Custom `#handle` template text is invisible in dark mode

**Where:** `projects/medra/ui/src/lib/toggle-switch/toggle-switch.styles.ts:43-47` & `projects/site/src/app/pages/docs/components/demos/toggle-switch-template.demo.html:3-5` · Constitution Article II
**Problem:** `thumbVariants` styles the thumb `<span>` with `bg-white` (`#ffffff` in both light and dark modes) and sets no foreground text color, while `toggle-switch-template.demo.html:4` renders `<span class="text-[10px] font-bold leading-none">{{ checked ? 'I' : 'O' }}</span>` with no text color either. On any dark-mode surface setting light inherited text — including the docs site root (`projects/site/src/app/app.ts:11`, `dark:text-surface-50`, which resolves to `var(--color-zinc-50)` / `#fafafa` per `projects/medra/ui/src/styles/tailwind-theme-medraui.css:214`) — custom `#handle` text or `currentColor` icons inside the `bg-white` thumb render near-white on `#ffffff` and fail dark-mode appearance (Constitution Article II, with `plan.md:23-25` recording `Complexity Tracking: None.`).
**Fix:** Add a foreground color token to `thumbVariants` in `projects/medra/ui/src/lib/toggle-switch/toggle-switch.styles.ts` (for example `text-surface-700` or `text-surface-900`, which remain `zinc-700`/`zinc-900` under `.dark`, or define an explicit `.dark` thumb background and contrasting text token) and verify dark-mode visibility in the docs demo and Playwright E2E test.

### F-03 [major] Thumb `thumbVariants` lacks flex centering for `#handle` content

**Where:** `projects/medra/ui/src/lib/toggle-switch/toggle-switch.styles.ts:43-47` · `ToggleSwitchComponent`
**Problem:** `thumbVariants` defines `'pointer-events-none absolute left-0.5 top-0.5 rounded-full bg-white shadow-overlay-sm'` with `size-3`/`size-4`/`size-5`, without `inline-flex items-center justify-center` (compare `projects/medra/ui/src/lib/checkbox/checkbox.styles.ts:13`). When a `#handle` template projects content into `<span [class]="thumbClass()">`, the inner node sits at inline baseline / top-left inside the 12–20px circular thumb instead of centered horizontally and vertically.
**Fix:** Add `inline-flex items-center justify-center` to the base class array of `thumbVariants` in `projects/medra/ui/src/lib/toggle-switch/toggle-switch.styles.ts`.

### F-04 [major] E2E `'O'` check passes on the adjacent label even if `#handle` renders nothing, and unit test omits `$implicit` context

**Where:** `e2e/site/toggle-switch-docs.spec.ts:77-81` & `projects/medra/ui/src/lib/toggle-switch/toggle-switch.component.spec.ts:152-177` · `plan.md:29-30`
**Problem:** Two test-assertion gaps leave `#handle` behavior under-verified: (1) `e2e/site/toggle-switch-docs.spec.ts:79` asserts `await expect(tplDemo).toContainText('O')` against the whole `<app-toggle-switch-template-demo>` host, whose adjacent `<label>` reads `"Custom handle (Off)"` (`toggle-switch-template.demo.html:8`) — containing `'O'` in `'Off'` — so the unchecked assertion passes even if `<ng-template #handle>` renders nothing, and neither `'O'` nor `'I'` is asserted inside `med-toggle-switch`; (2) `plan.md:29` specifies verifying `{ $implicit: checked, checked }`, yet `toggle-switch.component.spec.ts:152-177` tests only `let-checked="checked"` (never `let-checked` / `$implicit`), never tests `writeValue` updates, and queries `.custom-handle` on the fixture root instead of inside the thumb `span`.
**Fix:** Scope the Playwright assertions in `e2e/site/toggle-switch-docs.spec.ts` to the thumb `span[aria-hidden="true"]` inside `med-toggle-switch` (`'O'` before click, `'I'` after click) and verify dark-mode contrast; in `projects/medra/ui/src/lib/toggle-switch/toggle-switch.component.spec.ts`, verify both `$implicit` (`let-checked`) and `let-checked="checked"`, assert thumb containment (`querySelectorAll('span[aria-hidden="true"]')[1]`), and test programmatic `writeValue` updates.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `form-choice-inputs` (planned `#handle` template requirement) | `medra coverage`: `0/0` scenarios; no delta spec under `docs/changes/add-toggle-switch-handle-template/specs/` (`tasks.md` `T001`–`T003` cite no REQ/Scenario IDs) | unverified |
