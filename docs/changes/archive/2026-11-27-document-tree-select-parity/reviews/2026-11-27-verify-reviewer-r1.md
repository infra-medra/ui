# Review: document-tree-select-parity — verify

**Stage:** verify
**Verdict:** pass-with-findings
**Counts:** critical 0 · major 3 · minor 2
**Reviewer:** reviewer agent
**Date:** 2026-11-27

## Summary

The fast-track documentation change `document-tree-select-parity` adds `EXAMPLES` ("On this page") navigation with `example-*` IDs, all 12 TreeSelect doc sections (`Basic`, `Filter & Clear`, `Loading`, `Sizes`, `Disabled`, `Invalid`, `Float Label`, `Ifta Label`, `Template Driven`, `Reactive Forms`, `Signal Forms`, `Accessibility`), duplicate-heading-free `.txt` prose fragments, 9 new interactive demo pairs, and Playwright coverage in `e2e/site/tree-select-docs.spec.ts` without modifying `projects/medra/ui/`. Both the Jest suite (`Suite: green`) and `npx playwright test --reporter=list --project=site e2e/site/tree-select-docs.spec.ts` (`1 passed`, exit `0`) succeed. The verdict is `pass-with-findings` because three major accuracy/accessibility issues in the new prose and Accessibility demo, plus two minor test/demo gaps, should be fixed before archive.

## Findings

### F-01 [major] `tree-select-float-label.txt` inaccurately claims the label can float inside the trigger

**Where:** `projects/site/src/content/docs/tree-select-float-label.txt:1` · `T002`
**Problem:** `tree-select-float-label.txt:1` states: ``Wrap `med-tree-select` inside `med-float-label` with a `medFloatLabelText` label to float the label above or inside the trigger.`` However, `FloatLabelTextDirective` (`projects/medra/ui/src/lib/float-label/float-label-text.directive.ts:28-29`) and `FloatLabelComponent` (`projects/medra/ui/src/lib/float-label/float-label.component.ts:15`) drive resting/in-field placement from `:placeholder-shown` (`peer-[&:placeholder-shown:not(:focus)]:...`) and `[&>input]` / `[&>textarea]` padding selectors. Because `TreeSelectComponent` renders a `<div role="combobox">` trigger with its own internal placeholder (`projects/medra/ui/src/lib/tree-select/tree-select.component.ts:57-74`), the label cannot rest inside and float out of the trigger; only `variant="over"` avoids overlapping the trigger text (as already documented for `Select` and `CascadeSelect`).
**Fix:** Update `projects/site/src/content/docs/tree-select-float-label.txt:1` to instruct consumers to use `variant="over"` and explain that because `med-tree-select` uses a `<div role="combobox">` trigger rather than an `<input>`, the label stays floated above the trigger rather than resting inside it.

### F-02 [major] `tree-select-invalid.txt` inaccurately claims Angular form control validation state applies invalid styling automatically

**Where:** `projects/site/src/content/docs/tree-select-invalid.txt:1` · `T002`
**Problem:** `tree-select-invalid.txt:1` states: ``Set `[invalid]="true"` (or rely on Angular form control validation state) to highlight validation errors with danger borders and `aria-invalid="true"`.`` In `projects/medra/ui/src/lib/tree-select/tree-select.component.ts:64,97,120`, `TreeSelectComponent` does not inject `NgControl` and derives both `[attr.aria-invalid]` and `selectTriggerVariants({ ..., invalid: this.invalid() })` exclusively from its `invalid` input signal. `FormsModule` (`[(ngModel)]`) and `ReactiveFormsModule` (`formControlName`) do not set danger borders or `aria-invalid="true"` automatically—consumers must bind `[invalid]` explicitly (as `tree-select-template-driven.demo.html:7` and `tree-select-reactive-forms.demo.html:5` both do; only Signal Forms' `[formField]` directive pushes the `invalid` input automatically).
**Fix:** Update `projects/site/src/content/docs/tree-select-invalid.txt:1` to clarify that consumers bind `[invalid]` to a boolean or form-control validity expression (for example `control.invalid && control.touched`) to apply danger borders and `aria-invalid="true"` (or rely on `[formField]` in Signal Forms).

### F-03 [major] `tree-select-accessibility.demo.html` declares an unassociated `<label id="tree-select-a11y-label">`

**Where:** `projects/site/src/app/pages/docs/components/demos/tree-select-accessibility.demo.html:2-9` · `T002` · Constitution Article VI
**Problem:** Line 2 defines `<label id="tree-select-a11y-label" ...>Storage location</label>`, but neither `for` nor `aria-labelledby="tree-select-a11y-label"` wires it to `<med-tree-select>` (`TreeSelectComponent` in `projects/medra/ui/src/lib/tree-select/tree-select.component.ts:57-69,95-106` exposes no `inputId`, `ariaLabel`, or `ariaLabelledBy` inputs on its internal `<div #trigger role="combobox">`). Leaving an unreferenced `id="tree-select-a11y-label"` in the Accessibility demo models a broken label association while leaving the combobox without an accessible name.
**Fix:** Remove the dead `id="tree-select-a11y-label"` from `tree-select-accessibility.demo.html:2` (replacing the unassociated `<label>` with plain descriptive `<p>` text until `TreeSelectComponent` supports `inputId`/`ariaLabelledBy` in a library change) so the demo accurately illustrates the supported ARIA combobox attributes and keyboard trigger bindings without a misleading `id`.

### F-04 [minor] `e2e/site/tree-select-docs.spec.ts` omits interactive assertions for `Loading` spinner, `Accessibility` keyboard controls, form `aria-invalid`/selection, and `Sizes`

**Where:** `e2e/site/tree-select-docs.spec.ts:57-83` · `T001`
**Problem:** Although `e2e/site/tree-select-docs.spec.ts` checks all 12 section headings, TOC links, `app-prose`/`app-code-block` counts, basic selection, filter + clear, disabled, invalid, label text, and form error messages:
- `example-loading` (lines 57–60) never clicks `Fetch bins` (`tree-select-loading.demo.html:2`) to verify the `Loading...` spinner row, and never asserts `aria-expanded="false"` after `loadingTrigger.press('Escape')`.
- `example-sizes` (line 62) checks only `toHaveCount(3)` without checking distinct rendered heights or classes across `sm`, `default`, and `lg`.
- `example-template-driven`, `example-reactive-forms`, and `example-signal-forms` (lines 69–79) verify only error text on submit without asserting `aria-invalid="true"` on the combobox or selecting a node to verify validation clears.
- `example-accessibility` (lines 81–83) checks `aria-haspopup="tree"` and `aria-expanded="false"` without exercising the keyboard open/close bindings (`ArrowDown`/`Enter` and `Escape`) described in `tree-select-accessibility.txt:1`.
**Fix:** Strengthen `e2e/site/tree-select-docs.spec.ts:57-83` to click `Fetch bins` and assert the `Loading...` panel row + `aria-expanded="false"` on `Escape`, assert height ordering on the three size triggers, assert `aria-invalid="true"` and post-selection recovery on the form demos, and press `ArrowDown` and `Escape` on `a11yTrigger` verifying `aria-expanded` transitions.

### F-05 [minor] Redundant `[invalid]` binding in Signal Forms demo and missing `dark:` error text color across form demos

**Where:** `projects/site/src/app/pages/docs/components/demos/tree-select-signal-forms.demo.html:5,10` · `projects/site/src/app/pages/docs/components/demos/tree-select-template-driven.demo.html:12` · `projects/site/src/app/pages/docs/components/demos/tree-select-reactive-forms.demo.html:10` · `T002` · Constitution Article II
**Problem:** `tree-select-signal-forms.demo.html:5` binds `[invalid]="locationForm.location().invalid()"` alongside `[formField]="locationForm.location"`, even though Angular Signal Forms' `FormField` (`cvaControlCreate` / `CONTROL_BINDING_NAMES` in `@angular/forms/signals`) already syncs `invalid` automatically as stated in `tree-select-signal-forms.txt:1`. Additionally, all three form demos style their error message `<span>` with `text-danger-500` without a `dark:text-danger-400` dark-mode override (compare `projects/site/src/app/pages/docs/components/demos/file-upload-basic.demo.html:4`, which uses `text-danger-600 dark:text-danger-400`).
**Fix:** Remove the redundant `[invalid]` binding from `tree-select-signal-forms.demo.html:5` so `[formField]` demonstrates automatic `invalid` sync, and update `text-danger-500` to `text-danger-600 dark:text-danger-400` in all three form demo templates.

## Coverage

No delta specifications exist under `docs/changes/document-tree-select-parity/specs/` (`track: fast`, `Capabilities: None`; CLI pre-check `0/0 scenarios cited by a test`). Scope deliverables from `docs/changes/document-tree-select-parity/proposal.md` and `tasks.md` are traced below:

| Requirement | Evidence | Status |
|---|---|---|
| `proposal.md` §Scope (`EXAMPLES` with `example-*` IDs, all 12 TreeSelect doc sections, duplicate-heading-free `.txt` prose, interactive demos, `e2e/site/tree-select-docs.spec.ts`, zero library edits) | `T001` (`red` 2026-11-27), `T002` (`green` 2026-11-27), `medra suite` (`Suite: green`), `npx playwright test --reporter=list --project=site e2e/site/tree-select-docs.spec.ts` (`1 passed`, exit `0`), `grep -n "^#" projects/site/src/content/docs/tree-select-*.txt` (no headings found), `projects/site/src/app/pages/docs/components/tree-select.page.ts:51-189` | met |
