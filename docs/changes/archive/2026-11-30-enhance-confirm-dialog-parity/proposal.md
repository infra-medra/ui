# Proposal: enhance-confirm-dialog-parity

## Why

`ConfirmDialogService` already covers most of PrimeNG's ConfirmDialog (header, message, severity icon, labels, button severities and visibility, `closable`, `defaultFocus`, `position`, `draggable`, message and headless templates, and a declarative `<med-confirm-dialog key>` host). Four gaps remain. `closeOnEscape`, `dismissableMask`, `modal` and `breakpoints` exist on `DialogService` but `confirm()` does not forward them, so a confirmation cannot be made non-dismissable or responsive. The accept and reject buttons cannot show an icon, while PrimeNG has `acceptIcon` and `rejectIcon`. The dialog exposes `role="dialog"` with no description, while PrimeNG uses `role="alertdialog"`, which is the ARIA role for a dialog that interrupts the user for a decision, and screen readers do not read the message as its description. And the declarative host queries its `#content`, `#message` and `#headless` templates by name without `read: TemplateRef`, so an element carrying one of those names is taken for a template and breaks rendering (the bug fixed earlier in the drawer). The docs page has four loose blocks with no "On this page" index and no E2E coverage. This change closes those gaps and rebuilds the page in the current docs pattern.

## What Changes

- `ConfirmDialogOptions` and `med-confirm-dialog` gain `closeOnEscape`, `dismissableMask`, `modal` and `breakpoints`, forwarded to `DialogService.open()`, and `acceptIcon` and `rejectIcon`, icon names rendered inside the matching button before its label.
- The confirm dialog opens with `role="alertdialog"` and `aria-describedby` pointing at its message (plain or `messageTemplate`); a headless confirmation has no built-in message, so it gets no description.
- `DialogOptions` gains `role` (`'dialog' | 'alertdialog'`, default `'dialog'`) and `ariaDescribedBy`, which the confirm dialog uses and other callers can too.
- The `med-confirm-dialog` template queries read `TemplateRef`.
- The docs page is rebuilt with an `EXAMPLES` index and eight sections (Basic, Position, Template, Headless, Declarative, Behavior, Draggable, Accessibility), and a new E2E spec covers it.

## Scope

### In scope

- `ConfirmDialogService`, `ConfirmDialogComponent`, `ConfirmDialogContentComponent` and `ConfirmDialogOptions` changes above, with Jest tests first and TSDoc.
- `DialogService`, `DialogShellComponent` and `DialogShellOptions` changes for `role` and `ariaDescribedBy`, with Jest tests first.
- `.changeset/confirm-dialog-parity.md` (`minor`, `@medra.dev/ui`).
- Existing tests keep their assertions; tests that cover OVL-010 and OVL-011 scenarios that are already in the spec are tagged with their scenario ids.
- `confirm-dialog.page.ts` rebuilt, with demos `demos/confirm-dialog-{basic,position,template,headless,declarative,behavior,draggable,accessibility}.demo.{ts,html}` and prose `content/docs/confirm-dialog-*.txt`; the old `message` demo and prose are replaced by Template.
- New `e2e/site/confirm-dialog-docs.spec.ts`.

### Out of scope

- `header`, `footer`, `icon`, `accepticon` and `rejecticon` templates: `headlessTemplate` covers a custom layout, `icon`, `acceptIcon` and `rejectIcon` cover icons.
- `onHide` and `ConfirmEventType`: `closed$` already resolves `true`, `false` or `undefined`.
- A `target` option that sets `aria-expanded` and `aria-controls` on the trigger: focus already returns to the trigger on close; the Accessibility section shows the trigger markup.
- `blockScroll`, `rtl`, `appendTo`, `autoZIndex`, `baseZIndex`, motion options, `style`/`styleClass`/`maskStyleClass`, button style classes and pass-through or unstyled modes.
- `role` and `ariaDescribedBy` on the declarative `med-dialog` component.

## Track

**Track:** full
**Rationale:** Adds options, inputs and ARIA behavior to `ConfirmDialogService`, `ConfirmDialogComponent` and `DialogService` in `@medra.dev/ui` and fixes a template query, which needs delta requirements, unit tests and a changeset.
**Security:** not-relevant
**Security rationale:** UI-only dialog options, ARIA attributes and rendering over consumer content; no authentication, sensitive data, new external input, secrets, infrastructure or dependency change.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `overlays` | modified | OVL-010, OVL-011, OVL-029 |
| `dialog` | modified | DLD-008 |

## Impact

- **Code:** `projects/medra/ui/src/lib/confirm-dialog/**`, `projects/medra/ui/src/lib/dialog/{dialog.service.ts,dialog-shell.component.ts,dialog.tokens.ts}` and their specs, `.changeset/confirm-dialog-parity.md`, `projects/site/src/app/pages/docs/components/confirm-dialog.page.ts`, `demos/confirm-dialog-*`, `content/docs/confirm-dialog-*.txt`, `e2e/site/confirm-dialog-docs.spec.ts`.
- **Interfaces:** new `ConfirmDialogOptions` fields and `med-confirm-dialog` inputs `closeOnEscape`, `dismissableMask`, `modal`, `breakpoints`, `acceptIcon`, `rejectIcon`; new `DialogOptions` fields `role` and `ariaDescribedBy`. The confirm dialog's role changes from `dialog` to `alertdialog`, and it gains `aria-describedby`.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
