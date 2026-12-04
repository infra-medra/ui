---
"@medra.dev/ui": minor
---

ConfirmPopup: add `acceptIcon`, `rejectIcon` and `closeOnEscape` to `ConfirmPopupOptions` and `med-confirm-popup`. The popup now traps focus and is marked `aria-modal`, honors `defaultFocus` under the trap (`'none'` focuses the popup itself), sets `aria-expanded` and `aria-controls` on its trigger while open, and is described by the content template when one is used. The declarative host reads only `ng-template` elements as its `#content` and `#headless` templates.
