# Delta: content-containers

**Capability:** `content-containers`

## ADDED Requirements

### REQ CNT-099: Accordion custom toggleicon template

`AccordionTabComponent` SHALL support an optional `<ng-template #toggleicon let-active="active">` content child that replaces the default chevron `<med-icon>` indicator with `{ $implicit: boolean, active: boolean }` context.

#### Scenario CNT-099.S1: Custom toggleicon template renders and updates on expand/collapse

- **Given** an `<med-accordion-tab>` with `<ng-template #toggleicon let-active="active">`
- **When** the tab is collapsed and then clicked to expand
- **Then** the custom toggleicon template renders inside the header button with `active` equal to `false` initially and `true` when expanded
