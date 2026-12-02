---
'@medra.dev/ui': minor
---

Stepper: export the component as `medStepper` with public `next()` and `back()`, accept a `#step` template for the header steps in both orientations, link each header step to its panel with `aria-controls`, and add arrow-key navigation to the vertical step list. Steps: add a `stepTemplate` input, `StepItem.controls` and the exported `StepTemplateContext`.
