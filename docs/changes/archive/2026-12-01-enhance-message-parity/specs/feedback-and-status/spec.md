# Delta: Feedback and Status

**Capability:** `feedback-and-status`

## ADDED Requirements

### REQ FBK-016: Message docs page

The Message docs page SHALL list, in its "On this page" index, the sections Basic, Severity, Variant, Icon, Closable, Life, Sizes, Form and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table.

#### Scenario FBK-016.S1: Every section works

- **Given** the Message docs page
- **When** a visitor opens each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Severity shows all six severities, Variant shows outlined and simple messages, Icon shows a custom icon and an icon template, Closable removes its message when closed, Life hides its message after its time, Sizes shows three sizes, Form shows a simple error under an empty field, and Accessibility shows a polite status and an assertive alert

## MODIFIED Requirements

### REQ FBK-001: Message severity and announcement

`med-message` SHALL render projected content with a `severity` of `info` (default), `success`, `warn`, `danger`, `secondary` or `contrast`, each with its own default icon. It SHALL expose `role="status"` and `aria-live="polite"`, except `danger`, which SHALL escalate to `role="alert"` and `aria-live="assertive"`. The `icon` input SHALL override the default icon, an `ng-template` named `#icon` SHALL replace the icon element entirely, and `size` (`sm`, `default`, `lg`) SHALL change its padding. `variant` SHALL select the `default` filled card, an `outlined` card with a colored border and text on a transparent background, or a `simple` message with colored text and no background, border or padding.

#### Scenario FBK-001.S1: Default severity

- **Given** a message with no severity
- **When** it renders
- **Then** it uses the info style and `role="status"`

#### Scenario FBK-001.S2: Danger escalation

- **Given** a message with `severity="danger"`
- **When** it renders
- **Then** the host has `role="alert"` and `aria-live="assertive"`

#### Scenario FBK-001.S3: Icon override

- **Given** a message with a custom `icon`
- **When** it renders
- **Then** the custom icon replaces the severity icon

#### Scenario FBK-001.S4: Secondary and contrast

- **Given** messages with `severity="secondary"` and `severity="contrast"`
- **When** they render
- **Then** each uses its own card style and default icon
- **And** both are polite status regions

#### Scenario FBK-001.S5: Outlined variant

- **Given** a message with `severity="success"` and `variant="outlined"`
- **When** it renders
- **Then** its card has a success border and text color and no background color

#### Scenario FBK-001.S6: Simple variant

- **Given** a message with `severity="danger"` and `variant="simple"`
- **When** it renders
- **Then** its card has danger text color with no background, no border and no padding
- **And** the host still has `role="alert"`

#### Scenario FBK-001.S7: Icon template

- **Given** a message with an `<ng-template #icon>` holding custom content
- **When** it renders
- **Then** the custom content appears in place of the severity icon
- **But** a plain element named `#icon` is ignored and the severity icon shows

### REQ FBK-002: Message closing

`med-message` SHALL render a close button (labeled by `closeLabel`, default "Close") only when `closable` is true, showing the icon named by `closeIcon` (default `x-mark`). Activating it, or the elapse of `life` milliseconds, SHALL emit `closed`. The component SHALL NOT remove itself, and SHALL NOT auto-close when `life` is unset; destroying it SHALL cancel a pending `life` timer. When rendered on the server, a message with `life` set SHALL render and SHALL NOT start the `life` timer.

#### Scenario FBK-002.S1: No close button by default

- **Given** a message without `closable`
- **When** it renders
- **Then** no close button exists

#### Scenario FBK-002.S2: Close click

- **Given** a closable message
- **When** the user clicks the close button
- **Then** `closed` emits and the message remains in the DOM

#### Scenario FBK-002.S3: Life timer

- **Given** a message with `life` 3000
- **When** 3000 ms elapse
- **Then** `closed` emits automatically

#### Scenario FBK-002.S4: Destroy before expiry

- **Given** a message with `life` set
- **When** it is destroyed before the time elapses
- **Then** `closed` never emits

#### Scenario FBK-002.S5: Life on the server

- **Given** a message with `life` 3000, rendered on the server platform
- **When** 3000 ms elapse
- **Then** `closed` never emits

#### Scenario FBK-002.S6: Close icon

- **Given** a closable message with `closeIcon="trash"`
- **When** it renders
- **Then** the close button shows the "trash" icon and is still named by `closeLabel`

### REQ FBK-003: Inline message

`med-inline-message` SHALL render inline (not block) with projected text, the same six severities as `med-message`, and `role="status"` with `aria-live="polite"`. It SHALL NOT render a close button.

#### Scenario FBK-003.S1: Live region

- **Given** an inline message of any severity
- **When** it renders
- **Then** it is a polite status region and is inline

#### Scenario FBK-003.S2: No close

- **Given** an inline message
- **When** it renders
- **Then** it has no close button

#### Scenario FBK-003.S3: New severities

- **Given** inline messages with `severity="secondary"` and `severity="contrast"`
- **When** they render
- **Then** each shows its severity icon and its own text color
