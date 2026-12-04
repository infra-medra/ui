---
"@medra.dev/ui": minor
---

Message: new severities `secondary` and `contrast` (also accepted by InlineMessage, Toast, ConfirmDialog and ConfirmPopup), a `variant` input (`default`, `outlined` or `simple`), a `closeIcon` input and an `<ng-template #icon>` slot that replaces the severity icon. New `MessageVariant` type. To use `secondary` or `contrast`, register the solid `chat-bubble-left-ellipsis` and `megaphone` icons with `provideIcons()`, as for the other severity icons.
