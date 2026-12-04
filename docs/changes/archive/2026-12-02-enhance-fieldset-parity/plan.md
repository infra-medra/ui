# Plan: enhance-fieldset-parity

## Summary

**Label and group name.** `fieldset.component.ts` gets a `labelId` next to its `contentId`. Inside the `<legend>`, the rich legend and the `legend` text are wrapped in `<span [id]="labelId">`; the toggle button stays a sibling of that span, inside the legend. The `<fieldset>` binds `aria-labelledby` to `labelId`, so its accessible name is the legend text alone, without the button's Expand or Collapse label (CNT-004.S4).

**Region.** The content binds `role="region"` and `aria-labelledby` to `labelId` while `toggleable()` is true, and neither otherwise (CNT-004.S3, S4).

**Rich legend.** The `medFieldsetLegend` query becomes `contentChild(FieldsetLegendDirective, { descendants: false })`, so a nested fieldset's rich legend no longer hides the outer `legend` string (CNT-004.S7).

**Toggle icon.** `contentChild<TemplateRef<FieldsetToggleIconContext>>('toggleIcon', { descendants: false })`; when present, the toggle button renders it with `{ $implicit: collapsed, collapsed }` instead of the chevron. `FieldsetToggleIconContext { $implicit: boolean; collapsed: boolean }` is exported (CNT-004.S5).

**Classes.** New `legendClass` and `contentClass` inputs (`string`, default `''`) merged through `mergeClasses` into the legend's classes and the content's `pt-2 text-sm …` (CNT-004.S6); the existing internal `legendClass` computed is renamed `legendElementClass`.

The TSDoc is rewritten: native semantics and `disabled`, the group name, the region, the rich legend, the toggle icon, the events and the classes, keeping the no-animation note.

**Docs.** `fieldset.page.ts` is rewritten with `EXAMPLES` and seven sections; new demos and prose replace `fieldset-basic` and `fieldset-rich-legend`:

- Basic: a "Shipping address" fieldset with labelled name, street and city fields.
- Toggleable: a toggleable "Billing address" fieldset.
- Controlled: "Open" and "Close" `medButton`s bound to `[(collapsed)]`, with a status line (`data-testid="fieldset-status"`).
- Indicator: a `#toggleIcon` template showing a plus icon while collapsed and a minus icon while expanded (`data-testid="fieldset-indicator-plus"` / `-minus`).
- Template: a `medFieldsetLegend` with an avatar hidden from assistive technology and a name, naming the group.
- Disabled: a "Disable form" toggle button that sets `disabled`, so every field in the group is disabled at once.
- Accessibility: a toggleable "Contact preferences" fieldset with checkboxes, with prose on the group name, the region and the keys.

A `minor` changeset records the API (CNT-105).

## Constitution Check

| Article | Gate | Result | Note |
|---|---|---|---|
| I | Does every new or changed class in this change use standalone declarations and signal APIs, with no NgModule and no reliance on zone.js? | pass | New members are `input()`, `contentChild()` and `computed()`. |
| II | Does every styled element in this change use design tokens and CVA, merge the consumer `class` through the shared helper, and define its dark-mode appearance under the `dark` class? | pass | Legend and content classes go through `mergeClasses`; demo classes use tokens with `dark:` pairs. |
| III | Does every overlay and icon in this change reuse the shared OverlayService, focus trap and icon wrapper instead of a private implementation? | pass | No overlay; icons use `med-icon`. |
| IV | Does every input component in this change implement ControlValueAccessor, handle falsy values distinctly from null/undefined, and define all five field states? | n/a | No form field is added; demos use existing inputs. |
| V | Does each scenario map to a Jest test task ordered before its implementation task, and is every layout- or CSS-dependent scenario assigned a real-browser verification? | pass | CNT-004 maps to the red task T001 before T003; CNT-105.S1, which checks accessible names and disabled fields in a browser, maps to the red Playwright task T002 before T004. |
| VI | Does the plan specify ARIA roles, keyboard interactions, focus visibility and contrast for each interactive element, with a test or check for each? | pass | See "Accessibility"; CNT-004.S4 and CNT-105.S1 check the group name and the region. |
| VII | Is every piece of logic, prose, example and icon in this change original, and is all text added or changed outside `roadmap/` written in English? | pass | Demo content and prose are written from scratch in English. |
| VIII | Is every internal UI string in this change overridable through an input or per-call field with an English default, and does the change add no translation service? | pass | No new built-in string. |
| X | Does this change keep the `@medra.dev/ui` major equal to the repository's Angular major, use no `major` changeset unless it also moves the Angular baseline, and keep the peer ranges on that Angular major? | pass | `.changeset/fieldset-parity.md` is `minor`; the new group name and region are recorded in it. |
| XI | Does every test tagged with a scenario ID assert each Given and Then clause of that scenario, with defaults left unset where the scenario relies on them? | pass | CNT-004.S3 uses a fieldset with `toggleable` unset. |
| XII | Does this change keep every install, build and test step out of the job that holds the publish identity, with a workflow contract test asserting it? | n/a | No workflow file changes. |

## Complexity Tracking

None.

## Test Strategy

- **Command:** `npx jest projects/medra/ui/src/lib/fieldset`. The full run is `npm test`. The E2E is `npx playwright test --reporter=list --project=site e2e/site/fieldset-docs.spec.ts`.
- **Framework:** Jest with Angular TestBed for unit tests; Playwright against the built site for E2E, which checks accessible names through `getByRole('group', { name })` and `getByRole('region', { name })` with exact names.
- **Existing tests:** `fieldset.component.spec.ts` keeps its assertions; it reads the legend's `textContent`, which the label wrapper does not change. It has no scenario tags, so CNT-004.S1–S3 are repeated as tagged cases in the new `fieldset-legend.spec.ts`, next to S4–S7. CNT-005 keeps its existing coverage.
- **Task checks:** each task's verify command runs only the spec files that task writes or turns green.
- **E2E locators:** state-dependent roles are not used to hold a locator across a state change; a toggle button is located by `aria-controls`.
- **Defaults:** tests that rely on a default use a host or fixture that does not bind that input.
- **Review cases** (verify r1):
  - T005 makes the Disabled demo's "Disable form" button filled while pressed, adds one-line TSDoc to `toggleable`, `collapsed`, `collapseLabel` and the `#toggleIcon` query so the API table describes them, and, with the user's authorization to edit the locked `e2e/site/fieldset-docs.spec.ts`, replaces its page-wide prose and code-block counts with a check that each section's `h2` is followed by its own prose, demo and code block.
- **Public surface checklist:** `legendClass`, `contentClass`, `#toggleIcon`, `FieldsetToggleIconContext`, the group name, the content region.

| Scenario | Level | Test location |
|---|---|---|
| `CNT-004.S1` | unit | `projects/medra/ui/src/lib/fieldset/fieldset-legend.spec.ts` |
| `CNT-004.S2` | unit | `projects/medra/ui/src/lib/fieldset/fieldset-legend.spec.ts` |
| `CNT-004.S3` | unit | `projects/medra/ui/src/lib/fieldset/fieldset-legend.spec.ts` |
| `CNT-004.S4` | unit | `projects/medra/ui/src/lib/fieldset/fieldset-legend.spec.ts` |
| `CNT-004.S5` | unit | `projects/medra/ui/src/lib/fieldset/fieldset-legend.spec.ts` |
| `CNT-004.S6` | unit | `projects/medra/ui/src/lib/fieldset/fieldset-legend.spec.ts` |
| `CNT-004.S7` | unit | `projects/medra/ui/src/lib/fieldset/fieldset-legend.spec.ts` |
| `CNT-105.S1` | e2e | `e2e/site/fieldset-docs.spec.ts` |

## Accessibility

- **Roles:** the native `<fieldset>` is a group named by the legend label through `aria-labelledby`, so the toggle button's label stays out of the group's name. The toggle button keeps `aria-expanded`, `aria-controls` and its labels. A toggleable fieldset's content is a `region` named by the same label; a static fieldset's content adds no landmark.
- **Keyboard:** the toggle button is a native button: Tab reaches it, Enter and Space toggle. `disabled` takes every control inside out of the Tab order through the native `<fieldset disabled>`.
- **Focus visibility:** the toggle button and demo controls keep their own focus rings.
- **Contrast:** the fieldset's colors are unchanged; demo text uses surface tokens with `dark:` pairs, and the Template avatar is decorative.

## Decisions

### D-01: Name the group with `aria-labelledby`, keep the button in the legend

**Choice:** Wrap the legend text in a labelled span and point the `<fieldset>`'s `aria-labelledby` at it; the toggle button stays next to it inside the legend.
**Alternatives:** Make the whole legend content the toggle button, as PrimeNG does, or move the button outside the legend.
**Rationale:** `aria-labelledby` takes precedence over the legend's content when computing the group name, so the name becomes the legend alone without changing the layout, the click target or the existing Expand and Collapse labels.

### D-02: One `#toggleIcon` template

**Choice:** A single template receiving `collapsed`, as in Panel.
**Alternatives:** Separate `#expandicon` and `#collapseicon` templates.
**Rationale:** One template with the state covers both cases and keeps Panel and Fieldset alike.
