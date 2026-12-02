# Delta: Content Containers

**Capability:** `content-containers`

## ADDED Requirements

### REQ CNT-104: Panel docs page

The Panel docs page SHALL list, in its "On this page" index, the sections Basic, Toggleable, Controlled, Indicator, Template and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table.

#### Scenario CNT-104.S1: Every section works

- **Given** the Panel docs page
- **When** a visitor uses each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic shows a panel without a toggle button; Toggleable collapses and expands its content from the header; Controlled opens and closes its panel from outside buttons; Indicator shows a plus icon while collapsed and a minus icon while expanded; Template shows a rich header, a header action that does not toggle the panel and a footer; Accessibility shows a region named by the panel's header and a level-4 panel heading

## MODIFIED Requirements

### REQ CNT-002: Panel collapse

`med-panel` SHALL render its `header` text and projected content. When `toggleable` is true it SHALL expose a toggle button with `aria-expanded` and `aria-controls` and SHALL toggle the two-way bindable `collapsed` state exactly once per activation. When `toggleable` is false it SHALL NOT render a toggle button and SHALL NOT collapse on header click. On a user toggle it SHALL emit `beforeToggle` with the pre-toggle value strictly before the state changes and `afterToggle` with the post-toggle value, and SHALL NOT emit either for a programmatic write to `collapsed`. When it is toggleable and its header is shown, its content SHALL have `role="region"` and `aria-labelledby` referencing the header's title; otherwise the content SHALL have no `role`.

#### Scenario CNT-002.S1: Header click toggles

- **Given** a toggleable panel that is expanded
- **When** the user clicks the header
- **Then** `collapsed` becomes true and the toggle button reports `aria-expanded="false"`

#### Scenario CNT-002.S2: Not toggleable

- **Given** a panel with `toggleable` false
- **When** the user clicks the header
- **Then** the state does not change and no toggle button exists

#### Scenario CNT-002.S3: Button click toggles once

- **Given** a toggleable panel
- **When** the user clicks the toggle button
- **Then** `collapsed` changes exactly once

#### Scenario CNT-002.S4: Custom labels

- **Given** a toggleable panel with custom `expandLabel` and `collapseLabel`
- **When** it is collapsed or expanded
- **Then** the toggle button's `aria-label` uses the matching custom label

#### Scenario CNT-002.S5: Toggle events

- **Given** a toggleable, expanded panel listening to `beforeToggle`, `afterToggle` and `collapsedChange`
- **When** the user clicks the header, then the host sets `collapsed` to false
- **Then** the click emits `beforeToggle` with `false` while `collapsed` is still false, then `afterToggle` with `true`
- **And** the host's write emits neither `beforeToggle` nor `afterToggle`

#### Scenario CNT-002.S6: Content region

- **Given** a toggleable panel with `header="Billing"`, and a panel with `toggleable` unset
- **When** they render
- **Then** the toggleable panel's content has `role="region"` and `aria-labelledby` set to the `id` of the heading that shows "Billing"
- **And** the other panel's content has no `role` and no `aria-labelledby`

### REQ CNT-003: Panel toggler and header layout

`med-panel` SHALL honor `toggler` (`header` by default, or `icon`), `iconPos` (`end` by default, `start`, `center`) and `showHeader`. With `toggler="icon"` only the button SHALL toggle; with `showHeader` false the header row SHALL be hidden while the body content stays rendered. It SHALL render the `header` text as a heading of level `headerLevel` (`2`–`6`, default `3`). `medPanelHeader` content SHALL replace the `header` heading and carry the title `id`; `medPanelIcons` content SHALL render in the header before the toggle button, and a click inside it SHALL NOT toggle the panel; a `#toggleIcon` template SHALL replace the default chevron, receiving `collapsed`; `medPanelFooter` content SHALL render in a footer region after the content, which SHALL NOT be rendered without it and SHALL be hidden while the panel is collapsed. `headerClass`, `contentClass` and `footerClass` SHALL each be merged into the classes of the header row, the content and the footer.

#### Scenario CNT-003.S1: Icon-only toggler

- **Given** a toggleable panel with `toggler="icon"`
- **When** the user clicks the header row outside the button
- **Then** the panel does not toggle
- **But** clicking the button toggles it once

#### Scenario CNT-003.S2: Icon at start

- **Given** a toggleable panel with `iconPos="start"`
- **When** it renders
- **Then** the toggle button is placed before the header text

#### Scenario CNT-003.S3: Hidden header

- **Given** a panel with `showHeader` false
- **When** it renders
- **Then** the header row is absent and the projected content is still visible

#### Scenario CNT-003.S4: Rich header and header actions

- **Given** a toggleable panel with `header` set, `medPanelHeader` content and a `medPanelIcons` button
- **When** it renders and the user clicks the `medPanelIcons` button
- **Then** the projected header is shown instead of the `header` heading and carries the title `id` the content's `aria-labelledby` references
- **And** the `medPanelIcons` button sits in the header row before the toggle button, and its click leaves `collapsed` unchanged

#### Scenario CNT-003.S5: Toggle icon template

- **Given** a toggleable panel with a `#toggleIcon` template printing `collapsed`
- **When** it renders, then the user clicks the toggle button
- **Then** the toggle button shows the template's output for `false` and no default chevron, then the output for `true`

#### Scenario CNT-003.S6: Footer and region classes

- **Given** a panel with `medPanelFooter` content, `headerClass` set to `py-4`, `contentClass` set to `pt-0` and `footerClass` set to `justify-end`, and a panel without footer content
- **When** they render, then the first panel is collapsed
- **Then** the first panel's header row carries `py-4` instead of its default vertical padding, its content carries `pt-0` and keeps its other padding, and its footer region follows the content with a top divider and `justify-end`
- **And** the second panel has no footer region, and the first panel's footer is hidden once it is collapsed

#### Scenario CNT-003.S7: Header level

- **Given** a panel with `header="Hello"` and `headerLevel` unset
- **When** it renders, then `headerLevel` is set to `4`
- **Then** the header text is an `h3`, then an `h4`, and no other heading element is rendered
