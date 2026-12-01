# Proposal: enhance-progress-bar-parity

## Why

`med-progress-bar` already covers PrimeNG's ProgressBar core: `value` clamped to 0-100, `determinate` and `indeterminate` modes, `showValue` with `unit`, a `#content` template for the label, and `role="progressbar"` with an `aria-label`, plus `severity` and `size`, which PrimeNG lacks. Several gaps remain. PrimeNG shows the value inside the fill, while ours can only show it below the bar. There is no class for the value label (PrimeNG's `valueStyleClass`), no free fill color (`color`), and no `aria-labelledby` for a bar named by a visible heading. The `#content` query is untyped. The docs page has four demos, no "On this page" index and no E2E coverage. This change closes those gaps.

## What Changes

- `med-progress-bar` gains:
  - `valuePosition` (`below` or `inside`; default `below`). With `inside`, the label renders inside the fill and the track grows tall enough for the text.
  - `valueClass`, merged onto the value label.
  - `color`, any CSS color for the fill, which replaces the severity color when set.
  - `ariaLabelledBy`. When set, the bar gets `aria-labelledby` and no `aria-label`.
- The `#content` query is typed as `TemplateRef<{ $implicit: number }>`.
- The class TSDoc is rewritten.
- The docs page moves to the current pattern: an `EXAMPLES` index and nine sections (Basic, Dynamic, Indeterminate, Steps, Template, Severity, Sizes, Color, Accessibility), each with prose, a demo and a code block, and a new E2E spec.

## Scope

### In scope

- `progress-bar.component.ts` and `progress-bar.styles.ts` changes above, with Jest tests first in a new spec file; existing tests keep their assertions.
- `.changeset/progress-bar-parity.md` (`minor`, `@medra.dev/ui`).
- `projects/site/src/app/pages/docs/components/progress-bar.page.ts`, demos `demos/progress-bar-{basic,dynamic,indeterminate,steps,template,severity,sizes,color,accessibility}.demo.{ts,html}` (replacing `progress-bar-content` and `progress-bar-unit`), prose `content/docs/progress-bar-*.txt`.
- New `e2e/site/progress-bar-docs.spec.ts`.

### Out of scope

- A built-in value formatter: `#content` already formats the label.
- Value ranges other than 0-100.
- Pass-through, design-token and unstyled modes.

## Track

**Track:** full
**Rationale:** Adds inputs to `med-progress-bar` in `@medra.dev/ui` and a new label layout, which needs delta requirements, unit tests and a changeset.
**Security:** not-relevant
**Security rationale:** Styling and ARIA inputs over a presentational component; no authentication, sensitive data, new external input, secrets, infrastructure or dependency change.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `feedback-and-status` | modified | FBK-011, FBK-018 |

## Impact

- **Code:** `projects/medra/ui/src/lib/progress-bar/**`, `.changeset/progress-bar-parity.md`, `projects/site/src/app/pages/docs/components/progress-bar.page.ts`, `demos/progress-bar-*`, `content/docs/progress-bar-*.txt`, `e2e/site/progress-bar-docs.spec.ts`.
- **Interfaces:** new `med-progress-bar` inputs `valuePosition`, `valueClass`, `color` and `ariaLabelledBy`; new `ProgressBarValuePosition` type; `#content` typed.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
