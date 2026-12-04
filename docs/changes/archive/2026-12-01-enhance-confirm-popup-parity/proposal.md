# Proposal: enhance-confirm-popup-parity

## Why

`ConfirmPopupService` already covers most of PrimeNG's ConfirmPopup: an anchored `alertdialog` with a severity icon, message, labels, button severities and visibility, `defaultFocus`, content and headless templates, and a declarative `<med-confirm-popup key>` host. Several gaps remain. The accept and reject buttons cannot show an icon, while PrimeNG has `acceptIcon` and `rejectIcon`. Escape always closes the popup, with no `closeOnEscape` option. Tab moves focus out of the popup and the popup has no `aria-modal`, while PrimeNG keeps focus inside it. The trigger gets no `aria-expanded` or `aria-controls`, so assistive technology does not know that the button opened the popup. With a `contentTemplate` or a `headlessTemplate`, `aria-describedby` points at an id that no element has. The declarative host queries its `#content` and `#headless` templates without `read: TemplateRef`, so an element carrying one of those names is taken for a template (the bug fixed earlier in the drawer and the confirm dialog). The service's doc still says `key` is not implemented. The docs page has four loose blocks with no "On this page" index and no E2E coverage. This change closes those gaps and rebuilds the page in the current docs pattern.

## What Changes

- `ConfirmPopupOptions` and `med-confirm-popup` gain `acceptIcon` and `rejectIcon`, icon names rendered inside the matching button before its label, and `closeOnEscape` (default `true`).
- The popup traps focus while open and exposes `aria-modal="true"`. The `defaultFocus` target is marked with `cdkFocusInitial`, so the trap keeps focus on it; `defaultFocus: 'none'` focuses the popup itself rather than a button.
- While the popup is open, the trigger has `aria-expanded="true"` and `aria-controls` referencing the popup; on close both attributes return to their previous values.
- `aria-describedby` references the `contentTemplate` wrapper when a content template is used and is omitted for a headless popup.
- The `med-confirm-popup` template queries read `TemplateRef`.
- The service, types and content TSDoc are corrected.
- The docs page is rebuilt with an `EXAMPLES` index and seven sections (Basic, Template, Headless, Declarative, Focus, Behavior, Accessibility), and a new E2E spec covers it.

## Scope

### In scope

- `ConfirmPopupService`, `ConfirmPopupComponent`, `ConfirmPopupContentComponent` and `ConfirmPopupOptions` changes above, with Jest tests first and TSDoc.
- `.changeset/confirm-popup-parity.md` (`minor`, `@medra.dev/ui`).
- Existing tests keep their assertions; the new cases go in new spec files.
- `confirm-popup.page.ts` rebuilt, with demos `demos/confirm-popup-{basic,template,headless,declarative,focus,behavior,accessibility}.demo.{ts,html}` and prose `content/docs/confirm-popup-*.txt`; the old `content` and `accept-only` demos and prose are replaced by Template and Focus.
- New `e2e/site/confirm-popup-docs.spec.ts`.

### Out of scope

- An arrow pointing at the trigger: the Popover has none either, and both should change together.
- `appendTo`, `autoZIndex`, `baseZIndex`, `style`/`styleClass`, button style classes and `acceptButtonProps`/`rejectButtonProps`, motion options, and pass-through, design-token or unstyled modes.
- `accept`/`reject` callbacks: `closed$` already resolves `true`, `false` or `undefined`.
- `accepticon`/`rejecticon` templates: `acceptIcon` and `rejectIcon` cover icons, `headlessTemplate` covers a custom layout.

## Track

**Track:** full
**Rationale:** Adds options, inputs, focus trapping and ARIA behavior to `ConfirmPopupService` and `ConfirmPopupComponent` in `@medra.dev/ui` and fixes a template query, which needs delta requirements, unit tests and a changeset.
**Security:** not-relevant
**Security rationale:** UI-only popup options, ARIA attributes and rendering over consumer content; no authentication, sensitive data, new external input, secrets, infrastructure or dependency change.

## Capabilities

| Capability | Operation | Requirements |
|---|---|---|
| `overlays` | modified | OVL-012, OVL-030 |

## Impact

- **Code:** `projects/medra/ui/src/lib/confirm-popup/**`, `.changeset/confirm-popup-parity.md`, `projects/site/src/app/pages/docs/components/confirm-popup.page.ts`, `demos/confirm-popup-*`, `content/docs/confirm-popup-*.txt`, `e2e/site/confirm-popup-docs.spec.ts`.
- **Interfaces:** new `ConfirmPopupOptions` fields and `med-confirm-popup` inputs `acceptIcon`, `rejectIcon`, `closeOnEscape`. The popup gains `aria-modal="true"` and a focus trap; the trigger gains `aria-expanded` and `aria-controls` while the popup is open.
- **Data:** None.
- **Dependencies:** None.

## Open Questions

None.
