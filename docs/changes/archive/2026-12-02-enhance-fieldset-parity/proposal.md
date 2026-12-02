# Proposal: enhance-fieldset-parity

## Why

`med-fieldset` already covers the core of PrimeNG Fieldset: a native `<fieldset>` and `<legend>`, a `legend` string or a rich `medFieldsetLegend` slot, `toggleable` with a two-way `collapsed`, `beforeToggle` and `afterToggle`, and configurable Expand and Collapse labels, plus a `disabled` that the browser passes on to every control inside. These gaps remain:

- The toggle indicator cannot be replaced (PrimeNG `#toggleicon`, which receives `collapsed`).
- A toggleable fieldset's content is not a region named by its legend, as PrimeNG's accessibility guide describes.
- The group's accessible name includes the toggle button's label, so a screen reader announces "Invoice Collapse", and the name changes with the state.
- A rich legend inside a nested fieldset is picked up by the outer fieldset, the same leak fixed in Card and Panel.
- The legend and content cannot be styled one by one, as Card and Panel now allow.

The docs page has two demos, no "On this page" index and no E2E coverage. This change closes those gaps.

## What Changes

- A `#toggleIcon` template, receiving `collapsed`, replaces the default chevron inside the toggle button.
- The legend text, or the rich legend, is wrapped in a label element with an `id`. The `<fieldset>` is named by it through `aria-labelledby`, so its name is the legend alone.
- A toggleable fieldset's content gets `role="region"` and `aria-labelledby` pointing at the same label.
- The `medFieldsetLegend` query only looks at the fieldset's own children.
- New `legendClass` and `contentClass` inputs merge classes into the legend and the content.
- The TSDoc is rewritten to match.
- The docs page moves to the current pattern: an `EXAMPLES` index and seven sections (Basic, Toggleable, Controlled, Indicator, Template, Disabled, Accessibility), each with prose, a demo and a code block, and a new E2E spec.

## Scope

### In scope

- `projects/medra/ui/src/lib/fieldset/fieldset.component.ts`, with Jest tests first in a new spec file; `fieldset.component.spec.ts` keeps its assertions.
- `.changeset/fieldset-parity.md` (`minor`, `@medra.dev/ui`).
- `projects/site/src/app/pages/docs/components/fieldset.page.ts`, demos `demos/fieldset-*.demo.{ts,html}`, prose `content/docs/fieldset-*.txt`, replacing the old demos and prose.
- New `e2e/site/fieldset-docs.spec.ts`.

### Out of scope

- An expand and collapse animation (`motionOptions`).
- Naming the toggle button after the legend (`toggleButtonProps`): the configurable Expand and Collapse labels stay.
- `#expandicon` and `#collapseicon`: `#toggleIcon` receives `collapsed` and covers both.
- `#header` and `#content` templates: the `medFieldsetLegend` slot and default content fill the same places.
- Pass-through, design-token and unstyled options.

## Track

**Track:** full
**Rationale:** Adds a template, inputs and accessibility semantics to `med-fieldset` in `@medra.dev/ui`, which needs delta requirements, unit tests and a changeset.
**Security:** not-relevant
**Security rationale:** Layout, ARIA and a template of a form grouping container; no user data handling, URL, authentication, secret or dependency is involved.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `content-containers` | modified | CNT-004, CNT-105 |

## Impact

- **Code:** `projects/medra/ui/src/lib/fieldset/**`, `.changeset/fieldset-parity.md`, `projects/site/src/app/pages/docs/components/fieldset.page.ts`, `demos/fieldset-*`, `content/docs/fieldset-*.txt`, `e2e/site/fieldset-docs.spec.ts`.
- **Interfaces:** `FieldsetComponent` gains `legendClass`, `contentClass` and a `#toggleIcon` template; new exported `FieldsetToggleIconContext`; the `<fieldset>` gains `aria-labelledby` and a toggleable fieldset's content becomes a named region.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
