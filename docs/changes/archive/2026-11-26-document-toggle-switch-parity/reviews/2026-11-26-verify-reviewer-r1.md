# Review: document-toggle-switch-parity — verify

**Stage:** verify
**Verdict:** fail
**Counts:** critical 1 · major 4 · minor 1
**Reviewer:** reviewer agent
**Date:** 2026-11-26

## Summary

Verification fails because both `tasks.md` tasks remain unchecked without TDD `red` or `green` evidence (`medra validate --stage verify` fails `verify.tasks-done`, violating Constitution Article V), and browser inspection revealed four defects in the new ToggleSwitch docs page and demos. In particular, `toggle-switch.page.ts` creates a duplicate `id="accessibility"` that collides with `ComponentDocComponent` in the DOM and `"On this page"` navigation, the Template Driven `required` validation demo never enters an invalid state, the Signal Forms demo renders `aria-invalid="true"` immediately on load, and three switch demos lack accessible labels.

## Findings

### F-01 [critical] Tasks T001 and T002 are unfinished and violate TDD ordering without `red` evidence

**Where:** `docs/changes/document-toggle-switch-parity/tasks.md:3-4` · T001, T002 (Constitution Article V)
**Problem:** `medra status document-toggle-switch-parity --json` reports `phase: "tasked"` with `tasks: { total: 2, done: 0, next: "T001" }`, and `medra step --role reviewer --stage verify --md` reports `TDD evidence: T001 has no green or manual evidence; T002 [TEST] has no red evidence.` Both tasks remain unchecked (`- [ ]`) in `tasks.md`, `T002 [TEST]` is ordered `[after T001]` rather than test-first under `testing.mode: tdd` (`docs/config-flow.yaml:7`), and `medra validate document-toggle-switch-parity --stage verify --json` exits `1` with `verify.tasks-done` errors on `T001` and `T002`.
**Fix:** Order the test task before the implementation task in `tasks.md`, record failing `red` evidence for `T002` against the expanded E2E assertions before fixing the page/demos, and complete `T001` (`npm run build:site`) and `T002` (`npx playwright test --reporter=list --project=site e2e/site/toggle-switch-docs.spec.ts`) via `medra task done`.

### F-02 [major] Duplicate `id="accessibility"` and unprefixed example IDs collide with `ComponentDocComponent`

**Where:** `projects/site/src/app/pages/docs/components/toggle-switch.page.ts:38-47,117` (colliding with `projects/site/src/app/shared/component-doc.ts:56`) · T001 (Constitution Article VI)
**Problem:** `EXAMPLES` defines `{ id: 'accessibility', label: 'Accessibility' }` and line 117 renders `<h2 id="accessibility" ...>Accessibility</h2>`, duplicating `<section id="accessibility">` rendered by `ComponentDocComponent`. In the prerendered HTML (`projects/site/dist/analog/public/docs/components/toggle-switch/index.html:123`) and live Chromium DOM, `[id="accessibility"]` matches 2 elements and the `"On this page"` `<nav>` renders two `"Accessibility"` links both pointing to `/docs/components/toggle-switch#accessibility`. Every other component doc page (e.g., `checkbox.page.ts`, `radio-button.page.ts`, `input-text.page.ts`) prefixes example IDs with `example-` (`example-basic`, ..., `example-accessibility`) so they never collide with `COMPONENT_DOC_PARTS`.
**Fix:** Prefix all `EXAMPLES` IDs and matching section anchors in `toggle-switch.page.ts` with `example-` (e.g., `example-basic` through `example-accessibility`), and render section headings via `<app-prose id="example-..." [content]="..." />` with `## <Title>` headings in the `.txt` files for parity with the rest of the docs site.

### F-03 [major] Template Driven `required` validation demo never enters an invalid state

**Where:** `projects/site/src/app/pages/docs/components/demos/toggle-switch-template-driven.demo.html:3-10` and `projects/site/src/content/docs/toggle-switch-template-driven.txt:1` · T001
**Problem:** The demo places `required` on `<med-toggle-switch [(ngModel)]="checked" required #accepted="ngModel" [invalid]="accepted.invalid && (accepted.touched || submitted())" />` and `toggle-switch-template-driven.txt` states ToggleSwitch works with `[(ngModel)]` and `required` validation. In `@angular/forms` (`node_modules/@angular/forms/fesm2022/forms.mjs:4750,4801`), `CheckboxRequiredValidator` (`Validators.requiredTrue`) only matches `input[type=checkbox]`, whereas `<med-toggle-switch>` matches `RequiredValidator` (`Validators.required`), which considers boolean `false` non-empty and valid. Verified in Chromium: both on initial load and after clicking `Submit` while unchecked, `<med-toggle-switch>` stays `ng-valid` and `<input role="switch">` keeps `aria-invalid` unset (`null`).
**Fix:** Either wire a `requiredTrue` validator in the Template Driven demo (so submitting while unchecked marks `accepted.invalid` true and activates `[invalid]`), or remove the non-functional `required` / `submitted()` validation claim from `toggle-switch-template-driven.demo.html`, `toggle-switch-template-driven.demo.ts`, and `toggle-switch-template-driven.txt` (matching `checkbox-template-driven.demo.html`).

### F-04 [major] Signal Forms demo shows invalid error state immediately on load and conflicts with `[formField]`

**Where:** `projects/site/src/app/pages/docs/components/demos/toggle-switch-signal-forms.demo.html:3-7` and `projects/site/src/app/pages/docs/components/demos/toggle-switch-signal-forms.demo.ts:11-15` · T001
**Problem:** The demo binds both `[formField]="toggleForm.checked"` (with `required(path.checked)`) and `[invalid]="toggleForm.checked().invalid() && (toggleForm.checked().touched() || submitted())"`. In `@angular/forms/signals` (`node_modules/@angular/forms/fesm2022/signals.mjs:820-824`), `cvaControlCreate` automatically writes `fieldState.invalid()` into the component's `invalid` input. Because `required(path.checked)` marks `checked: false` invalid immediately, both SSR HTML (`projects/site/dist/analog/public/docs/components/toggle-switch/index.html:103`) and live Chromium render `aria-invalid="true"` and `ring-danger-500` on initial page load before any user interaction or submit, making the `(touched() || submitted())` expression shown in the code block dead/misleading.
**Fix:** Bind `[formField]="toggleForm.checked"` without a conflicting `[invalid]` expression or eager `required(path.checked)` error on load (matching `checkbox-signal-forms.demo.html` and `radio-button-signal-forms.demo.html`, displaying the bound value instead).

### F-05 [major] Controlled, Invalid, and Disabled demos render switches without accessible names

**Where:** `projects/site/src/app/pages/docs/components/demos/toggle-switch-controlled.demo.html:2`, `projects/site/src/app/pages/docs/components/demos/toggle-switch-invalid.demo.html:2`, `projects/site/src/app/pages/docs/components/demos/toggle-switch-disabled.demo.html:2-3` · T001 (Constitution Article VI)
**Problem:** In these three demos, `<med-toggle-switch>` is not wrapped in a `<label>` or paired via `inputId` + `<label for="...">` (`Invalid` uses an unassociated `<span>`, while `Controlled` and `Disabled` provide no label for the switch inputs). As `projects/site/src/content/docs/toggle-switch-intro.txt:1` states and Constitution Article VI (WCAG 2.1 AA 4.1.2) requires, `ToggleSwitchComponent` has no internal label input and relies on a consumer `<label>` for an accessible name (compare `checkbox-disabled.demo.html` and `checkbox-invalid.demo.html`).
**Fix:** Wrap each `<med-toggle-switch>` in `<label>` (or associate via `inputId` and `<label for="...">`) in `toggle-switch-controlled.demo.html`, `toggle-switch-invalid.demo.html`, and `toggle-switch-disabled.demo.html`.

### F-06 [minor] E2E spec omits TOC/code-block checks, 6 of 8 demos, keyboard Space check, and console/hydration errors

**Where:** `e2e/site/toggle-switch-docs.spec.ts:15-36` · T002
**Problem:** `e2e/site/toggle-switch-docs.spec.ts` passes (`1 passed` when run against the built site) only because it verifies `h2#${id}` visibility, the `controlled` button click, `disabled`, and `pageerror`. It does not check `"On this page"` TOC `#example-*` links, prose/code-block rendering, interactive switch toggling and state/validation assertions across Basic, Controlled (direct switch click), Invalid, Template Driven, Reactive Forms, Signal Forms, and Accessibility (`<label for="a11y-toggle">` click and `Space` key), or `console` errors and hydration warnings (`NG0500`–`NG0505`) checked in `e2e/site/checkbox-docs.spec.ts:23-28`.
**Fix:** Expand `e2e/site/toggle-switch-docs.spec.ts` to assert `"On this page"` `#example-*` links, prose and `<app-code-block>` visibility per section, interactive behavior across all 8 demos (including `Space` key and `<label>` association), and zero `console` errors or hydration warnings.

## Coverage

| Requirement | Evidence | Status |
|---|---|---|
| `— (no spec delta)` | Fast-track documentation-only change (`docs/changes/document-toggle-switch-parity/specs/` is empty; `proposal.md:30-32`). Checked against `proposal.md:13-17`, `tasks.md:3-4`, and Constitution Articles I–XII; `npm run build:site` succeeded and `e2e/site/toggle-switch-docs.spec.ts` passed (`1 passed`), while F-01–F-06 block verify. | partial |
