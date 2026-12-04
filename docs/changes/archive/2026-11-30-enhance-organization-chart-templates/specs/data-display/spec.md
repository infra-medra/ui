# Delta: Data Display

**Capability:** `data-display`

## ADDED Requirements

### REQ DAT-080: Organization chart node template

A projected `#node` template SHALL render inside every node box in place of the label text, receiving the node as `$implicit` and its `level`, `expanded` and `selected`. The built-in toggle and checkbox SHALL still render next to it, and the treeitem SHALL be labelled by the element that holds the rendered template.

#### Scenario DAT-080.S1: Template content and context

- **Given** `selectionMode` `'single'`, a root `{ label: 'CEO', data: { title: 'Chief Executive' } }` with a child `{ label: 'CTO', data: { title: 'Chief Technology' } }`, and a `#node` template showing `data.title`, `level`, `expanded` and `selected`
- **When** the user clicks "CTO"
- **Then** the root box shows "Chief Executive 1 open no" and the child box "Chief Technology 2 open yes"
- **And** neither box shows its plain `label`

#### Scenario DAT-080.S2: Built-in controls and name kept

- **Given** the chart of DAT-080.S1 with `selectionMode` `'checkbox'`
- **When** it renders
- **Then** the root box still has its collapse toggle and both boxes their checkbox
- **And** each treeitem's `aria-labelledby` names an element inside its box holding the template content "Chief Executive" or "Chief Technology"

### REQ DAT-081: Organization chart toggle templates and keys

A projected `#togglerIcon` template SHALL replace the icon inside every built-in collapse toggle, receiving the node's `expanded` as `$implicit`; the toggle SHALL keep its `aria-label` and `aria-expanded`. A projected `#collapseButton` template SHALL replace the whole toggle of every parent, receiving `$implicit` (the node), `expanded` and `toggle()`, which SHALL collapse or expand the node, update `collapsedKeys` and emit `nodeCollapse`/`nodeExpand` exactly as the built-in toggle does. Neither template SHALL render when `collapsible` is `false` or on a leaf. Clicks and keydown events inside the toggle area, built in or templated, SHALL not reach the node box, so they never select the node; Enter or Space on the built-in toggle SHALL collapse or expand the node.

#### Scenario DAT-081.S1: Toggler icon

- **Given** a root with one child and a `#togglerIcon` template showing "minus" when expanded and "plus" otherwise
- **When** the user activates the toggle
- **Then** before, the toggle shows "minus", has no built-in icon and is named "Collapse"
- **And** after, it shows "plus", is named "Expand" and has `aria-expanded="false"`

#### Scenario DAT-081.S2: Collapse button

- **Given** `selectionMode` `'single'`, a root `{ key: 'root', label: 'Root' }` with one child, `[(collapsedKeys)]` bound to `{}`, and a `#collapseButton` template with a button calling `toggle()` and showing `expanded`
- **When** the user clicks that button
- **Then** no built-in toggle renders, the child is hidden, the button shows "false", `collapsedKeys` is `{ root: true }` and `nodeCollapse` emitted the root
- **And** the selection stays `null`

#### Scenario DAT-081.S3: Not collapsible or leaf

- **Given** `collapsible` `false`, a root with one leaf child, and both a `#togglerIcon` and a `#collapseButton` template
- **When** it renders
- **Then** neither template renders in any box

#### Scenario DAT-081.S4: Keys on the built-in toggle

- **Given** `selectionMode` `'single'` and a root with one child
- **When** the user presses Enter on the root's toggle, then Space on it
- **Then** after Enter the child is hidden and after Space it renders again
- **And** the selection stays `null`

### REQ DAT-082: Organization chart checkbox icon template

In `'checkbox'` mode a projected `#checkboxIcon` template SHALL replace the check and partial icons inside every built-in checkbox, receiving `checked` as `$implicit` and `partial`; the box keeps `aria-checked`. Outside checkbox mode it SHALL not render.

#### Scenario DAT-082.S1: Checkbox icon states

- **Given** `selectionMode` `'checkbox'`, a root with children "A" and "B", and a `#checkboxIcon` template showing "on", "part" or "off"
- **When** the user checks "A"
- **Then** "A" shows "on", "B" shows "off" and the root shows "part"
- **And** no checkbox has a built-in icon and the root has `aria-checked="mixed"`

#### Scenario DAT-082.S2: Only in checkbox mode

- **Given** `selectionMode` `'multiple'` and a `#checkboxIcon` template
- **When** it renders
- **Then** the template renders in no box

## MODIFIED Requirements

### REQ DAT-079: Organization chart documentation page

The `/docs/components/organization-chart` page SHALL list its examples in an `EXAMPLES` index and render, for each of Basic, Collapsible, Controlled, Content, Single selection, Multiple selection, Checkbox selection and Accessibility, a section with an `example-*` heading reachable from "On this page", English prose, a live demo and its code block, without console or hydration errors.

#### Scenario DAT-079.S1: Every example section works

- **Given** the built docs site
- **When** a visitor opens `/docs/components/organization-chart` and follows each "On this page" link
- **Then** each of the eight sections scrolls into view with its prose, demo and code block
- **And** collapsing a node, the expand-all and collapse-all buttons, the custom node content with its custom toggle icon, single, multiple and checkbox selection with their event logs, and the keyboard path of the accessibility demo behave as each section describes, with no console or hydration error
