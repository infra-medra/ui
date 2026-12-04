# Proposal: enhance-stepper-parity

## Why

`med-stepper` already covers the core of PrimeNG Stepper: a wizard with Next/Back, a `linear` mode, a two-way `activeIndex`, `completed`, a vertical orientation and overridable labels. Four gaps remain:

- A panel cannot drive navigation itself. PrimeNG hands each panel an `activateCallback` for its own buttons; here a consumer must hide the built-in row and manage `activeIndex` from outside.
- A step header cannot be customized (PrimeNG's step `content` template).
- A step header is not linked to the panel it shows: PrimeNG pairs them with `aria-controls` and an id.
- The vertical step column has no arrow-key navigation, while the horizontal `med-steps` header has a roving tabindex.

The docs page has two demos, no "On this page" index and no E2E coverage, and its vertical prose says the panel sits below the step column while it renders beside it. This change closes those gaps.

## What Changes

- `med-stepper` is exported as `medStepper`, and `next()` and `back()` become public, so a panel's own buttons can call them; `next()` on the last step still emits `completed`.
- A `#step` template projected into `med-stepper` replaces each header's circle and label, in both orientations, with the item, its index, its state and whether it is disabled in its context. The header button, `aria-current` and linear gating stay the stepper's.
- `med-steps` gains a `stepTemplate` input used for that, and `StepItem` gains an optional `controls` id rendered as `aria-controls` on an interactive step.
- Each `med-step-panel` gets a stable generated id, and each header step points at its panel with `aria-controls`.
- The vertical step column becomes a vertical toolbar: one tab stop, ArrowUp/ArrowDown with wrap and Home/End, skipping disabled steps, moving focus without changing the step.
- The docs page moves to the current pattern: an `EXAMPLES` index and seven sections (Basic, Linear, Custom navigation, Step template, Steps only, Vertical, Accessibility), each with prose, a demo and a code block, and a new E2E spec.

## Scope

### In scope

- `stepper.component.ts`, `step-panel.component.ts`, `steps.component.ts` and `steps.types.ts` changes above, with Jest tests first in new spec files; existing tests keep their assertions.
- `.changeset/stepper-parity.md` (`minor`, `@medra.dev/ui`).
- `projects/site/src/app/pages/docs/components/stepper.page.ts`, demos `demos/stepper-{basic,linear,navigation,template,steps-only,vertical,accessibility}.demo.{ts,html}`, prose `content/docs/stepper-*.txt`, replacing the old demos and prose.
- New `e2e/site/stepper-docs.spec.ts`.
- A pending item in `roadmap/` for a vertical layout with each panel under its own step.

### Out of scope

- A vertical layout with each panel under its own step (PrimeNG's `StepItem`): it needs a new authoring API; recorded in the roadmap.
- Identifying steps by `value` instead of index: `activeIndex` already plays that role, and changing it would break consumers.
- A `tablist`/`tab`/`tabpanel` role model: a wizard keeps the step toolbar with `aria-current="step"`; `aria-controls` adds the header-to-panel link.
- Pass-through, design-token, unstyled and motion options.

## Track

**Track:** full
**Rationale:** Adds public methods, an export name, a template and ids to `med-stepper`, and an input and an item field to `med-steps` in `@medra.dev/ui`, which needs delta requirements, unit tests and a changeset.
**Security:** not-relevant
**Security rationale:** Presentation, keyboard handling and ARIA attributes of a wizard; no authentication, sensitive data, new external input, secrets, infrastructure or dependency change.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `menus-and-navigation` | modified | NAV-015, NAV-016, NAV-017, NAV-036 |

## Impact

- **Code:** `projects/medra/ui/src/lib/stepper/**`, `projects/medra/ui/src/lib/steps/steps.component.ts`, `projects/medra/ui/src/lib/steps/steps.types.ts`, `.changeset/stepper-parity.md`, `projects/site/src/app/pages/docs/components/stepper.page.ts`, `demos/stepper-*`, `content/docs/stepper-*.txt`, `e2e/site/stepper-docs.spec.ts`, `roadmap/roadmap-execucao.md`.
- **Interfaces:** `StepperComponent` `exportAs: 'medStepper'` with public `next()` and `back()`; a `#step` template on `med-stepper`; `StepsComponent.stepTemplate`; `StepItem.controls`; new exported `StepTemplateContext`; `StepPanelComponent.panelId`.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
