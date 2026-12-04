---
"@medra.dev/ui": minor
---

InlineMessage: new `icon` and `size` (`sm`, `default`, `lg`) inputs and an `<ng-template #icon>` slot that replaces the severity icon. The text now wraps instead of being truncated to one line, with the icon aligned to its first line. The `secondary` and `contrast` severities use the `mini` `chat-bubble-left-ellipsis` and `megaphone` icons, so register those with `provideIcons()` before using them.
