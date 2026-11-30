# Proposal: enhance-popover-parity

## Why

`med-popover` already matches PrimeNG's Popover API for opening and closing (`toggle`, `show` with a target override, `hide`), labelling and outside-click dismissal, but two gaps remain. On open, focus lands on the pane itself, so keyboard users must press Tab before they reach the first control, while PrimeNG moves focus to the first focusable element and lets the consumer opt out. And content can only be projected directly; there is no content template with a way to close the popover from inside it. The docs page has only two loose blocks with no "On this page" index and does not show a controlled (anchored to another element) popover, positions, focus handling or accessible triggers. This change closes those gaps and rebuilds the page in the current docs pattern.

## What Changes

- On open, focus moves to the first focusable element inside the popover, or to the pane when it has none. `focusOnShow` (default `true`) set to `false` leaves focus where it was.
- `#content` template: when projected, it replaces the directly projected content and receives a function that closes the popover, as `$implicit` and as `close`, exported as `PopoverContentContext`.
- The docs page is rebuilt with an `EXAMPLES` index and seven sections (Basic, Controlled, Template, Position, Dismissable, Focus, Accessibility), and a new E2E spec covers it.

## Scope

### In scope

- `PopoverComponent` changes above, with Jest tests first, TSDoc, the `PopoverContentContext` type, and `.changeset/popover-parity.md` (`minor`, `@medra.dev/ui`).
- The existing Jest test "moves real focus onto the pane on open" changes, because its content has a button that now receives focus; the pane case is kept with content that has no focusable element.
- `popover.page.ts` rebuilt, with demos `demos/popover-{basic,controlled,template,position,dismissable,focus,accessibility}.demo.{ts,html}` and prose `content/docs/popover-*.txt`; the old `customized` demo and prose are replaced.
- New `e2e/site/popover-docs.spec.ts`.

### Out of scope

- `ariaCloseLabel`: the popover has no built-in close button.
- `aria-modal` and a focus trap: the popover is non-modal and closes on an outside click, so it does not trap focus.
- `aria-expanded` and `aria-controls` on the trigger: the consumer's markup; the Accessibility section shows them.
- `appendTo`, `autoZIndex`, `baseZIndex`, `motionOptions` (handled by `OverlayService`), `style` (the `class` input covers it), pass-through and unstyled modes.

## Track

**Track:** full
**Rationale:** Adds an input, a template, a template context and a type to `PopoverComponent` in `@medra.dev/ui` and changes where focus lands on open, which needs delta requirements, unit tests and a changeset.
**Security:** not-relevant
**Security rationale:** UI-only overlay focus and rendering over consumer content; no authentication, sensitive data, new external input, secrets, infrastructure or dependency change.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `overlays` | modified | OVL-015, OVL-027, OVL-028 |

## Impact

- **Code:** `projects/medra/ui/src/lib/popover/**`, `.changeset/popover-parity.md`, `projects/site/src/app/pages/docs/components/popover.page.ts`, `demos/popover-*`, `content/docs/popover-*.txt`, `e2e/site/popover-docs.spec.ts`.
- **Interfaces:** new input `focusOnShow`; new template `#content`; new type `PopoverContentContext`. Focus on open now lands on the first focusable element instead of the pane when the content has one; set `focusOnShow` to `false` to keep focus on the trigger.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
