---
"@medra.dev/ui": minor
---

Fieldset: the `<fieldset>` is now named by its legend label through `aria-labelledby`, so its accessible name is the legend alone and no longer includes the toggle button's Expand or Collapse label. A toggleable fieldset's content is now a `role="region"` named by the legend. A `#toggleIcon` template (`FieldsetToggleIconContext`) replaces the chevron, and new `legendClass` and `contentClass` inputs merge classes into the legend and the content. A nested fieldset's `medFieldsetLegend` no longer replaces the outer fieldset's `legend`.
