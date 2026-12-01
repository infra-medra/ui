---
"@medra.dev/ui": minor
---

Toast: each `<med-toast>` host now has its own stack at its `position`, removed with the host, so hosts at different positions show toasts at the same time (calls with no host still share one stack). A toast's timer pauses while it is hovered or focused and restarts with its full `life`. New `life` input and `(closed)` output on `<med-toast>`; new `icon`, `styleClass` and `data` options; `ToastService.addAll()` and `ToastService.closed$` with the new `ToastCloseEvent` and `ToastMessageContext` types; `onClose` in the `messageTemplate` context. The host's `#message` and `#headless` slots now only read `ng-template`s.
