---
"@medra.dev/ui": patch
---

Raise the text contrast of every severity color to WCAG 2.1 AA (4.5:1) in the light and dark schemes. Filled buttons, tags, badges, button badges, avatar initials, the completed step, and the selected date now use the `700` step with white text (hover `800`, active `900`) instead of `500`/`600`, which fell to 2.2–4.8:1. Colored labels on light surfaces (outlined, text and link buttons, active tabs and menu links, inline messages, file upload messages, the active step) move from `600` to `700`, and outlined and text buttons shift their label to `800` (light) or `300` (dark) while pressed. Adds `SOLID_SEVERITY_LABEL_CLASSES` for severity fills that carry text.
