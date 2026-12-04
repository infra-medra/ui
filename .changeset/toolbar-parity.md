---
"@medra.dev/ui": minor
---

Toolbar: new `ariaLabelledBy` input names the toolbar by another element instead of `ariaLabel`. New `startClass`, `centerClass` and `endClass` inputs merge classes into each region. The centre region is now rendered only when the toolbar has `medToolbarCenter` content, so a toolbar without centre content no longer carries an empty region and an extra gap between start and end. The toolbar detects centre content through `ToolbarCenterDirective`, so import it wherever `medToolbarCenter` is used.
