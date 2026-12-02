---
"@medra.dev/ui": minor
---

Panel: new `beforeToggle` and `afterToggle` outputs emit the `collapsed` value before and after a user toggle, not for a programmatic write. A toggleable panel with a visible header now gives its content `role="region"` named by the header's title. New `medPanelHeader`, `medPanelIcons` and `medPanelFooter` slots (`PanelHeaderDirective`, `PanelIconsDirective`, `PanelFooterDirective`) add a rich header, header actions that never toggle the panel and a footer; a `#toggleIcon` template (`PanelToggleIconContext`) replaces the chevron. New `headerClass`, `contentClass` and `footerClass` inputs merge classes into each region, and `headerLevel` (`PanelHeaderLevel`, 2–6, default 3) sets the heading level of the `header` text.
