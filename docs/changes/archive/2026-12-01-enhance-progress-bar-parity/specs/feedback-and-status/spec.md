# Delta: Feedback and Status

**Capability:** `feedback-and-status`

## ADDED Requirements

### REQ FBK-018: ProgressBar docs page

The ProgressBar docs page SHALL list, in its "On this page" index, the sections Basic, Dynamic, Indeterminate, Steps, Template, Severity, Sizes, Color and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table.

#### Scenario FBK-018.S1: Every section works

- **Given** the ProgressBar docs page
- **When** a visitor opens each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic shows its value inside the fill, Dynamic reaches 100 and restarts, Indeterminate has no value, Steps advances one step per click, Template shows a custom label, Severity shows five colored bars, Sizes shows three heights, Color shows a fill in a custom color, and Accessibility shows a bar named by its visible heading

## MODIFIED Requirements

### REQ FBK-011: Progress bar

`med-progress-bar` SHALL expose `role="progressbar"` with `aria-valuemin` 0, `aria-valuemax` 100 and an `aria-label` (default "Progress"), or, when `ariaLabelledBy` is set, `aria-labelledby` and no `aria-label`. In `determinate` mode (default) it SHALL set `aria-valuenow` to the value clamped to 0-100 and size the fill proportionally; in `indeterminate` mode it SHALL omit `aria-valuenow` and never show the numeric label. With `showValue` it SHALL show the value with `unit` (default "%"), or a projected `#content` template receiving the value, below the bar or, with `valuePosition="inside"`, inside the fill; `valueClass` SHALL be merged onto that label. `color` SHALL set the fill color in place of the severity color.

#### Scenario FBK-011.S1: Defaults

- **Given** a progress bar with no inputs
- **When** it renders
- **Then** `aria-valuenow` is 0 and `aria-label` is "Progress"

#### Scenario FBK-011.S2: Label

- **Given** a progress bar with `value` 40 and `showValue`
- **When** it renders
- **Then** "40%" is shown

#### Scenario FBK-011.S3: Indeterminate

- **Given** a progress bar in `indeterminate` mode with `showValue`
- **When** it renders
- **Then** there is no `aria-valuenow` and no numeric label

#### Scenario FBK-011.S4: Value inside

- **Given** a progress bar with `value` 40, `showValue` and `valuePosition="inside"`
- **When** it renders
- **Then** "40%" is shown inside the fill element
- **And** no label is shown below the bar

#### Scenario FBK-011.S5: Value class

- **Given** a progress bar with `showValue` and `valueClass="font-bold"`
- **When** it renders
- **Then** the value label has the `font-bold` class

#### Scenario FBK-011.S6: Custom color

- **Given** a progress bar with `color="#7c3aed"`
- **When** it renders
- **Then** the fill's background color is `#7c3aed`
- **And** the fill has no severity background class

#### Scenario FBK-011.S7: Labelled by

- **Given** a progress bar with `ariaLabelledBy="upload-title"`
- **When** it renders
- **Then** the progressbar has `aria-labelledby="upload-title"` and no `aria-label`
