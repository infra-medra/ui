# Delta: Content Containers

**Capability:** `content-containers`

## ADDED Requirements

### REQ CNT-105: Fieldset docs page

The Fieldset docs page SHALL list, in its "On this page" index, the sections Basic, Toggleable, Controlled, Indicator, Template, Disabled and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table.

#### Scenario CNT-105.S1: Every section works

- **Given** the Fieldset docs page
- **When** a visitor uses each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic shows a group named by its legend with no toggle button; Toggleable collapses and expands its content from the legend; Controlled opens and closes its fieldset from outside buttons; Indicator shows a plus icon while collapsed and a minus icon while expanded; Template shows a rich legend that names the group; Disabled disables every field in the group at once; Accessibility shows a group whose name is its legend alone and whose content is a region named by the legend

## MODIFIED Requirements

### REQ CNT-004: Fieldset legend and collapse

`med-fieldset` SHALL render a native `<fieldset>` with a `<legend>` showing the `legend` text, or the projected `medFieldsetLegend` content when the fieldset itself has it, inside a label element with an `id`; the `<fieldset>` SHALL be named by that label through `aria-labelledby`. When `toggleable` is true it SHALL expose a toggle button (with `aria-expanded`, `aria-controls` and the expand/collapse labels), toggle `collapsed` once per activation, including on legend click, and give its content `role="region"` and `aria-labelledby` referencing the label; a `#toggleIcon` template SHALL replace the default chevron, receiving `collapsed`. When not toggleable, clicking the legend SHALL NOT toggle and the content SHALL have no `role`. `legendClass` and `contentClass` SHALL each be merged into the classes of the legend and the content.

#### Scenario CNT-004.S1: Legend click toggles

- **Given** a toggleable fieldset
- **When** the user clicks the legend
- **Then** `collapsed` becomes true and the content is hidden

#### Scenario CNT-004.S2: Rich legend

- **Given** a fieldset with projected `medFieldsetLegend` content and a `legend` string
- **When** it renders
- **Then** the projected legend is shown instead of the string, inside the label that names the `<fieldset>`

#### Scenario CNT-004.S3: Not toggleable

- **Given** a fieldset with `toggleable` unset
- **When** the user clicks the legend
- **Then** nothing changes, no toggle button exists and the content has no `role` and no `aria-labelledby`

#### Scenario CNT-004.S4: Group name and region

- **Given** a toggleable fieldset with `legend="Invoice"`
- **When** it renders
- **Then** the `<fieldset>` has `aria-labelledby` referencing an element inside the legend whose text is exactly "Invoice", which does not contain the toggle button
- **And** the content has `role="region"` and `aria-labelledby` referencing the same element

#### Scenario CNT-004.S5: Toggle icon template

- **Given** a toggleable fieldset with a `#toggleIcon` template printing `collapsed`
- **When** it renders, then the user clicks the toggle button
- **Then** the toggle button shows the template's output for `false` and no default chevron, then the output for `true`

#### Scenario CNT-004.S6: Legend and content classes

- **Given** a fieldset with `legendClass` set to `px-3` and `contentClass` set to `pt-4`
- **When** it renders
- **Then** the legend carries `px-3` instead of its default horizontal padding and the content carries `pt-4` instead of its default top padding

#### Scenario CNT-004.S7: Nested rich legend

- **Given** a fieldset with a `legend` string holding a nested fieldset that has `medFieldsetLegend` content
- **When** it renders
- **Then** the outer fieldset shows its own `legend` string, and the nested fieldset shows its rich legend
