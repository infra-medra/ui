# Delta: Feedback and Status

**Capability:** `feedback-and-status`

## ADDED Requirements

### REQ FBK-019: ProgressSpinner docs page

The ProgressSpinner docs page SHALL list, in its "On this page" index, the sections Basic, Severity, Sizes, Custom, Determinate, Dynamic and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table.

#### Scenario FBK-019.S1: Every section works

- **Given** the ProgressSpinner docs page
- **When** a visitor opens each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic shows a spinning status, Severity shows five colors, Sizes shows three sizes, Custom shows a thicker, faster spinner with a filled background, Determinate shows a still arc with its value in the center, Dynamic reaches 100 and restarts, and Accessibility shows a spinner named by its visible text

## MODIFIED Requirements

### REQ FBK-012: Progress spinner

`med-progress-spinner` SHALL render a spinner styled by `severity`, `size` and `strokeWidth` (default "5"), named by `aria-label` (default "Loading") or, when `ariaLabelledBy` is set, by `aria-labelledby` with no `aria-label`. With `value` unset (default) it SHALL spin and expose `role="status"`. With a `value`, it SHALL stop spinning, draw an arc covering `(value - min) / (max - min)` of the circle (value clamped to `min`-`max`, defaults 0 and 100), and expose `role="progressbar"` with `aria-valuenow`, `aria-valuemin` and `aria-valuemax`; `showValue` SHALL then show the value with `unit` (default "%") in the center. `animationDuration` SHALL set the spin duration, `fill` the circle's background, and under `prefers-reduced-motion` the spin SHALL be three times slower.

#### Scenario FBK-012.S1: Default label

- **Given** a progress spinner
- **When** it renders
- **Then** it has `role="status"` and `aria-label="Loading"`

#### Scenario FBK-012.S2: Stroke width

- **Given** a spinner with `strokeWidth="8"`
- **When** it renders
- **Then** its circles use stroke width 8

#### Scenario FBK-012.S3: Determinate

- **Given** a spinner with `value` 75
- **When** it renders
- **Then** it has `role="progressbar"` with `aria-valuenow` 75, `aria-valuemin` 0 and `aria-valuemax` 100
- **And** its arc covers 75% of the circle and it does not spin

#### Scenario FBK-012.S4: Range

- **Given** a spinner with `min` 0, `max` 200 and `value` 250
- **When** it renders
- **Then** `aria-valuenow` is 200, `aria-valuemax` is 200 and the arc covers the whole circle

#### Scenario FBK-012.S5: Show value

- **Given** a spinner with `value` 40 and `showValue`
- **When** it renders
- **Then** "40%" is shown in its center
- **And** a spinner with `showValue` but no `value` shows no number

#### Scenario FBK-012.S6: Custom look

- **Given** a spinner with `animationDuration="0.5s"` and `fill="#f1f5f9"`
- **When** it renders
- **Then** its spin lasts 0.5s per turn and its circle's background is `#f1f5f9`

#### Scenario FBK-012.S7: Labelled by

- **Given** a spinner with `ariaLabelledBy="loading-text"`
- **When** it renders
- **Then** it has `aria-labelledby="loading-text"` and no `aria-label`

#### Scenario FBK-012.S8: Reduced motion

- **Given** a spinning spinner
- **When** it renders
- **Then** under `prefers-reduced-motion` its spin duration is three times its normal duration
