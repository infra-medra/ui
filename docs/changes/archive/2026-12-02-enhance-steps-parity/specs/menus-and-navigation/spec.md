# Delta: Menus and Navigation

**Capability:** `menus-and-navigation`

## ADDED Requirements

### REQ NAV-037: Steps docs page

The Steps docs page SHALL list, in its "On this page" index, the sections Basic, Read-only, Step template, Router, Item class and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table.

#### Scenario NAV-037.S1: Every section works

- **Given** the Steps docs page
- **When** a visitor opens each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic changes the step from a step and from Next, Read-only shows its steps without buttons, Step template shows custom step content, Item class shows a step with its own class, Accessibility moves focus with ArrowRight to a step that shows a focus ring, and Router navigates through a `routerLink` step without a page reload

## MODIFIED Requirements

### REQ NAV-015: Steps indicator

`med-steps` SHALL render each step as a numbered circle with a label connected by a line, using an interactive element for each enabled step and a plain span for a disabled one. Completed steps SHALL show a check icon instead of a number, and the current step SHALL have `aria-current="step"`. Clicking a step SHALL set `activeIndex` (two-way). In `readonly` mode every step SHALL be non-interactive and the list SHALL lose its toolbar role. Interactive steps SHALL use a roving tabindex (starting at the first enabled step) moved by ArrowLeft/ArrowRight with wrap and Home/End, skipping disabled steps; arrow keys SHALL move focus without changing `activeIndex`. `ariaLabel` (default "Progress") SHALL label the nav. A `stepTemplate` SHALL replace each step's circle and label, interactive or not, receiving the item, its index, its state and whether it is disabled. An item's `controls` id SHALL be rendered as `aria-controls` on its interactive step. Interactive steps SHALL show the focus ring under `focus-visible`. While the list is a toolbar, each list item SHALL have `role="none"`; a read-only list's items SHALL have no role. An enabled, interactive item with `routerLink` SHALL render as a link whose `href` comes from the Router integration, keeping the roving tabindex and `aria-controls`; activating it with a click, Enter or Space SHALL navigate and set `activeIndex`, and it SHALL never be marked `aria-current="page"`. An item's `class` SHALL be merged onto its step's button, link or span.

#### Scenario NAV-015.S1: Arrows do not activate

- **Given** a steps list with step 0 active
- **When** the user presses ArrowRight
- **Then** focus moves to step 1 and `activeIndex` stays 0

#### Scenario NAV-015.S2: Step template

- **Given** a steps list with step 1 active, a disabled step 2 and a `stepTemplate`
- **When** it renders
- **Then** every step shows the template content instead of the default circle and label, and the template receives index 0 with state `completed`, index 1 with state `active` and index 2 with `disabled` true

#### Scenario NAV-015.S3: Controlled element

- **Given** a steps list whose first item has `controls: 'panel-a'`
- **When** it renders
- **Then** the first step has `aria-controls="panel-a"` and the other steps have no `aria-controls`

#### Scenario NAV-015.S4: List structure

- **Given** an interactive steps list and a read-only one
- **When** they render
- **Then** the interactive list has `role="toolbar"` and each of its items has `role="none"`
- **And** the read-only list has no role and its items have no role

#### Scenario NAV-015.S5: Router step

- **Given** a steps list on step 0 whose step 2 has `routerLink: '/payment'` and whose step 3 has `routerLink: '/confirm'` and is disabled, with the Router integration provided
- **When** it renders and the user clicks step 2, then focuses it and presses Space
- **Then** step 2 is a link with the Router's `href`, the disabled step 3 is not a link, the click navigates to `/payment` without the browser's own navigation and sets `activeIndex` to 2, step 2 then has `aria-current="step"` and never `aria-current="page"`, and Space navigates again

#### Scenario NAV-015.S6: Item class

- **Given** a steps list whose step 0 has `class: 'step-a'`, whose disabled step 1 has `class: 'step-b'` and whose router step 2 has `class: 'step-c'`
- **When** it renders
- **Then** the step 0 button has `step-a`, the step 1 span has `step-b` and the step 2 link has `step-c`
