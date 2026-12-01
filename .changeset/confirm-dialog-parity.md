---
"@medra.dev/ui": minor
---

ConfirmDialog: `confirm()` options and `med-confirm-dialog` inputs `closeOnEscape`, `dismissableMask`, `modal`, `breakpoints`, `acceptIcon` and `rejectIcon`. The confirm dialog now opens with `role="alertdialog"` and `aria-describedby` pointing at its message. `med-confirm-dialog` only takes `ng-template` elements as its `#content`, `#message` and `#headless` templates. Dialog: `DialogOptions` gains `role` (`'dialog'` or `'alertdialog'`) and `ariaDescribedBy`.
