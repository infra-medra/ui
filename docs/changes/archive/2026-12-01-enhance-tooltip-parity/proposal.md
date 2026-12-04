# Proposal: enhance-tooltip-parity

## Why

The `medTooltip` directive already covers most of PrimeNG's Tooltip: string or template content, `tooltipPosition`, `tooltipEvent`, `tooltipDisabled`, `showDelay`/`hideDelay`, `life`, `hideOnEscape`, `showOnEllipsis`, `role="tooltip"` with `aria-describedby`, and a touch lifecycle. Several gaps remain. There is no `autoHide`: moving the pointer from the trigger onto the tooltip closes it, so its text cannot be selected or read at leisure, which WCAG 1.4.13 asks hover content to allow. The directive binds `aria-describedby` on its host, which overwrites a description the consumer already set and removes it once the tooltip closes. There is no way to style the panel (PrimeNG's `tooltipStyleClass`) or to nudge its position (`positionTop`/`positionLeft`). An open tooltip ignores later changes: new content is not shown, and `tooltipDisabled` turning true does not close it. The class doc has truncated sentences. The docs page has three loose blocks with no "On this page" index and no E2E coverage. This change closes those gaps and rebuilds the page in the current docs pattern.

## What Changes

- New inputs `autoHide` (default `true`; `false` keeps the tooltip open while the pointer is over it), `tooltipClass` (classes merged onto the panel) and `tooltipOffsetX`/`tooltipOffsetY` (extra pixels added to the panel position, default `0`).
- `aria-describedby` keeps the host's own ids: the tooltip id is appended while open and the original value is restored on close.
- An open tooltip updates when its content or `tooltipClass` changes, and closes when `tooltipDisabled` becomes true or its content becomes empty.
- The class TSDoc is rewritten.
- The docs page is rebuilt with an `EXAMPLES` index and eight sections (Basic, Template, Custom, Triggers, Timing, Auto Hide, Ellipsis, Accessibility), and a new E2E spec covers it.

## Scope

### In scope

- `TooltipDirective` and `TooltipPanelComponent` changes above, with Jest tests first and TSDoc.
- `.changeset/tooltip-parity.md` (`minor`, `@medra.dev/ui`).
- Existing tests keep their assertions; the new cases go in a new spec file.
- `tooltip.page.ts` rebuilt, with demos `demos/tooltip-{basic,template,custom,triggers,timing,auto-hide,ellipsis,accessibility}.demo.{ts,html}` and prose `content/docs/tooltip-*.txt`; the old `states` and `behavior` demos and prose are replaced.
- New `e2e/site/tooltip-docs.spec.ts`.

### Out of scope

- `escape: false` (HTML strings): content stays plain text or a template, never `innerHTML`.
- `tooltipOptions`: it duplicates the inputs.
- PrimeNG's defaults `tooltipPosition: 'right'` and `tooltipEvent: 'hover'`: ours stay `top` and `both`, so keyboard users get the tooltip by default.
- Arrow, `fitContent`, `appendTo`, `tooltipZIndex`, `positionStyle`, and pass-through, design-token or unstyled modes.

## Track

**Track:** full
**Rationale:** Adds inputs and changes ARIA and lifecycle behavior of `TooltipDirective` in `@medra.dev/ui`, which needs delta requirements, unit tests and a changeset.
**Security:** not-relevant
**Security rationale:** UI-only inputs and ARIA attributes; content stays plain text or a template, with no new HTML rendering, external input, secrets, infrastructure or dependency change.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `overlays` | modified | OVL-016, OVL-017, OVL-031 |

## Impact

- **Code:** `projects/medra/ui/src/lib/tooltip/**`, `.changeset/tooltip-parity.md`, `projects/site/src/app/pages/docs/components/tooltip.page.ts`, `demos/tooltip-*`, `content/docs/tooltip-*.txt`, `e2e/site/tooltip-docs.spec.ts`.
- **Interfaces:** new `medTooltip` inputs `autoHide`, `tooltipClass`, `tooltipOffsetX`, `tooltipOffsetY`. `aria-describedby` now keeps the host's own value.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
