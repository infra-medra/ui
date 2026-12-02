# Delta: Menus and Navigation

**Capability:** `menus-and-navigation`

## ADDED Requirements

### REQ NAV-036: Stepper docs page

The Stepper docs page SHALL list, in its "On this page" index, the sections Basic, Linear, Custom navigation, Step template, Steps only, Vertical and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table.

#### Scenario NAV-036.S1: Every section works

- **Given** the Stepper docs page
- **When** a visitor opens each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic advances with Next and jumps from a header step, Linear keeps later steps disabled until they are reached, Custom navigation moves with buttons inside the panels and reports completion, Step template shows custom header content, Steps only changes the step without panels, Vertical moves between steps with ArrowDown and Enter, and Accessibility shows a header step that points at its panel with `aria-controls`

## MODIFIED Requirements

### REQ NAV-015: Steps indicator

`med-steps` SHALL render each step as a numbered circle with a label connected by a line, using an interactive element for each enabled step and a plain span for a disabled one. Completed steps SHALL show a check icon instead of a number, and the current step SHALL have `aria-current="step"`. Clicking a step SHALL set `activeIndex` (two-way). In `readonly` mode every step SHALL be non-interactive and the list SHALL lose its toolbar role. Interactive steps SHALL use a roving tabindex (starting at the first enabled step) moved by ArrowLeft/ArrowRight with wrap and Home/End, skipping disabled steps; arrow keys SHALL move focus without changing `activeIndex`. `ariaLabel` (default "Progress") SHALL label the nav. A `stepTemplate` SHALL replace each step's circle and label, interactive or not, receiving the item, its index, its state and whether it is disabled. An item's `controls` id SHALL be rendered as `aria-controls` on its interactive step.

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

### REQ NAV-016: Stepper wizard

`med-stepper` SHALL show only the active step panel, each panel being a `role="group"` labelled with its own label. Next SHALL advance and Back SHALL return (disabled on the first step); on the last step Next SHALL read "Finish" and emit `completed` instead of advancing. Header steps SHALL jump directly to a step by default. With `linear`, header steps ahead of the current one SHALL be disabled while earlier ones remain clickable, and a panel's own `disabled` SHALL stay in force. `showNavigation` false SHALL hide the Back/Next row. Labels (`backLabel`, `nextLabel`, `completeLabel`) and `ariaLabel` SHALL be customizable. `activeIndex` SHALL be two-way. The stepper SHALL be exported as `medStepper` with public `next()` and `back()` that behave like the Next and Back buttons. A `#step` template projected into the stepper SHALL replace each header step's content in both orientations. Each panel SHALL have a unique id, and each interactive header step SHALL reference its panel with `aria-controls`.

#### Scenario NAV-016.S1: Finish

- **Given** a stepper on its last step
- **When** the user presses the final button
- **Then** `completed` is emitted and the step does not change

#### Scenario NAV-016.S2: Linear gating

- **Given** a linear stepper on step 1
- **When** it renders
- **Then** header steps after step 1 are disabled and steps before it are clickable

#### Scenario NAV-016.S3: Navigation from a panel

- **Given** a stepper with `showNavigation` false and three panels, each with its own button calling `next()` through a `medStepper` reference
- **When** the user presses the first and second panels' buttons, then the third panel's
- **Then** the stepper moves to step 2 and then emits `completed` without changing the step
- **And** a button calling `back()` returns to step 1

#### Scenario NAV-016.S4: Step template in both orientations

- **Given** a stepper with a `#step` template
- **When** it renders horizontally and then vertically
- **Then** in each orientation every header step shows the template content, and the active step keeps `aria-current="step"`

#### Scenario NAV-016.S5: Header points at its panel

- **Given** a stepper with three panels
- **When** it renders horizontally and then vertically
- **Then** in each orientation the panels have three distinct ids, and each interactive header step has `aria-controls` equal to its own panel's id

### REQ NAV-017: Stepper vertical orientation

With `orientation="vertical"`, `med-stepper` SHALL render its own vertical step list instead of `med-steps`, one header button per panel showing number and label together, with `aria-current="step"` on the active one, a single shared content area, and the same jump, linear and Next/Back semantics as horizontal mode. The vertical list SHALL be a `role="toolbar"` with `aria-orientation="vertical"` and a roving tabindex starting at the active step (or the first enabled one), moved by ArrowUp/ArrowDown with wrap and Home/End, skipping disabled steps; these keys SHALL move focus without changing `activeIndex`.

#### Scenario NAV-017.S1: Vertical jump

- **Given** a vertical non-linear stepper
- **When** the user clicks the third step header
- **Then** the third panel is shown

#### Scenario NAV-017.S2: Vertical keyboard

- **Given** a vertical stepper on step 0 whose step 1 is disabled
- **When** the user focuses step 0 and presses ArrowDown, then End, then ArrowDown
- **Then** focus moves to step 2, then to the last step, then wraps to step 0, only the focused step has tabindex 0, and `activeIndex` stays 0
