# Proposal: enhance-progress-spinner-parity

## Why

`med-progress-spinner` is indeterminate only, with `severity`, `size`, `strokeWidth` and `ariaLabel`. PrimeNG's ProgressSpinner also has a determinate mode (`value`, `min`, `max`) that draws a track and a proportional arc, plus `animationDuration` and `fill`, and it can be named with `aria-labelledby`. Its markup also has a value text element, which we expose as `showValue`. Our spinner ignores the user's reduced-motion preference. The docs page has a single demo, no "On this page" index and no E2E coverage. This change closes those gaps.

## What Changes

- `med-progress-spinner` gains:
  - `value` (default `null`, indeterminate), `min` (default 0) and `max` (default 100). With a value, the arc stops spinning and covers the value's share of the circle, and the element becomes `role="progressbar"` with `aria-valuenow`, `aria-valuemin` and `aria-valuemax`. Without one it stays a spinning `role="status"`.
  - `showValue` and `unit` (default `%`), which show the value in the center in determinate mode only.
  - `animationDuration` (a CSS duration) for the spin speed, and `fill` for the circle's background.
  - `ariaLabelledBy`. When set, the spinner gets `aria-labelledby` and no `aria-label`.
- With `prefers-reduced-motion`, the spinner turns three times slower instead of stopping, so it still shows activity.
- The class TSDoc is rewritten.
- The docs page moves to the current pattern: an `EXAMPLES` index and seven sections (Basic, Severity, Sizes, Custom, Determinate, Dynamic, Accessibility), each with prose, a demo and a code block, and a new E2E spec.

## Scope

### In scope

- `progress-spinner.component.ts` changes above, with Jest tests first in a new spec file; existing tests keep their assertions.
- `.changeset/progress-spinner-parity.md` (`minor`, `@medra.dev/ui`).
- `projects/site/src/app/pages/docs/components/progress-spinner.page.ts`, demos `demos/progress-spinner-{basic,severity,sizes,custom,determinate,dynamic,accessibility}.demo.{ts,html}`, prose `content/docs/progress-spinner-*.txt`.
- New `e2e/site/progress-spinner-docs.spec.ts`.

### Out of scope

- `role="progressbar"` for the indeterminate spinner: without a value it is a loading notice, so it stays `role="status"` (FBK-012.S1).
- PrimeNG's four color tokens; color comes from `severity`.
- Pass-through, design-token and unstyled modes.

## Track

**Track:** full
**Rationale:** Adds a determinate mode and inputs to `med-progress-spinner` in `@medra.dev/ui`, which needs delta requirements, unit tests and a changeset.
**Security:** not-relevant
**Security rationale:** Presentational inputs on an SVG indicator; no authentication, sensitive data, new external input, secrets, infrastructure or dependency change.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `feedback-and-status` | modified | FBK-012, FBK-019 |

## Impact

- **Code:** `projects/medra/ui/src/lib/progress-spinner/**`, `.changeset/progress-spinner-parity.md`, `projects/site/src/app/pages/docs/components/progress-spinner.page.ts`, `demos/progress-spinner-*`, `content/docs/progress-spinner-*.txt`, `e2e/site/progress-spinner-docs.spec.ts`.
- **Interfaces:** new `med-progress-spinner` inputs `value`, `min`, `max`, `showValue`, `unit`, `animationDuration`, `fill` and `ariaLabelledBy`; a slower spin under reduced motion.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
