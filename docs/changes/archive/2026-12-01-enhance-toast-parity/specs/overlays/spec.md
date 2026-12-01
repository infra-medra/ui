# Delta: Overlays

**Capability:** `overlays`

## ADDED Requirements

### REQ OVL-032: Toast pause on hover and focus

A toast's `life` timer SHALL pause while the pointer is over the toast or focus is inside it, and SHALL restart with the toast's full `life` once both the pointer and focus have left. Sticky toasts SHALL stay sticky.

#### Scenario OVL-032.S1: Hover pauses

- **Given** a toast with `life` 1000
- **When** the pointer enters it after 800 ms and stays for another 1000 ms
- **Then** the toast is still shown

#### Scenario OVL-032.S2: Leaving restarts the full life

- **Given** a hovered toast with `life` 1000
- **When** the pointer leaves it
- **Then** the toast is still shown 900 ms later
- **And** it is removed once 1000 ms have passed since the pointer left

#### Scenario OVL-032.S3: Focus pauses

- **Given** a toast with `life` 1000 whose close button has focus
- **When** 2000 ms pass
- **Then** the toast is still shown
- **And** it is removed 1000 ms after focus leaves it

### REQ OVL-033: Toast message options

`ToastOptions` SHALL accept `icon`, which replaces the severity icon; `styleClass`, which is added to the toast's element; and `data`, which is carried on the `ToastMessage` given to its templates. `ToastService.addAll()` SHALL show each of the given messages in order and return their ids. The `messageTemplate` context SHALL provide `onClose`, which closes that toast like its close button.

#### Scenario OVL-033.S1: Icon and style class

- **Given** the toast service
- **When** a toast is shown with `icon: 'star'` and `styleClass: 'promo'`
- **Then** its message shows the `star` icon instead of the severity icon
- **And** its element has the `promo` class

#### Scenario OVL-033.S2: Data in the template

- **Given** a `messageTemplate` that renders `message.data.count`
- **When** a toast is shown with that template and `data: { count: 3 }`
- **Then** the toast shows "3"

#### Scenario OVL-033.S3: Add all

- **Given** the toast service
- **When** `addAll()` is called with three messages
- **Then** three toasts are shown in the given order
- **And** it returns three distinct ids

#### Scenario OVL-033.S4: Close from a message template

- **Given** a toast whose `messageTemplate` has a button calling `onClose()`
- **When** the button is clicked
- **Then** only that toast is removed

### REQ OVL-034: Toast close events

When a user closes a toast (its close button, or `onClose` from a template) or its `life` runs out, `ToastService.closed$` SHALL emit a `ToastCloseEvent` with the message and a `reason` of `'close'` or `'life'`, and the `<med-toast>` host that displayed it SHALL emit the same event from `(closed)`. `dismiss()` and `clear()` SHALL NOT emit.

#### Scenario OVL-034.S1: Close button

- **Given** a `<med-toast>` host showing a toast
- **When** the user clicks the toast's close button
- **Then** `closed$` and the host's `(closed)` each emit once with that message and `reason: 'close'`

#### Scenario OVL-034.S2: Life

- **Given** a toast with `life` 1000
- **When** 1000 ms pass
- **Then** `closed$` emits that message with `reason: 'life'`

#### Scenario OVL-034.S3: Programmatic removal

- **Given** two visible toasts
- **When** one is removed with `dismiss(id)` and the other with `clear()`
- **Then** `closed$` does not emit

### REQ OVL-035: Toast docs page

The Toast docs page SHALL list, in its "On this page" index, the sections Basic, Severity, Position, Multiple, Life, Template, Headless, Duplicates and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table.

#### Scenario OVL-035.S1: Every section works

- **Given** the Toast docs page
- **When** a visitor opens each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic shows a toast with a summary and detail, Severity shows all six severities, Position shows toasts in two corners at once, Multiple shows three toasts from one click, Life keeps a sticky toast and keeps a timed toast while hovered, Template shows a custom body whose button closes it, Headless shows custom content without the message chrome, Duplicates shows a single toast after two clicks, and Accessibility shows a polite status and an assertive alert

## MODIFIED Requirements

### REQ OVL-020: Declarative toast

`med-toast` SHALL display only messages whose key matches its `key`, SHALL support sticky messages, and SHALL take its `position` from its input. Each `med-toast` SHALL own its own stack at its position, so hosts at different positions show toasts at the same time, and its stack SHALL be removed when the host is destroyed. Its `life` input SHALL set the default `life` for its messages when a call sets neither `life` nor `sticky`. With `preventDuplicates`, a message SHALL be suppressed when its stack already shows a message with the same `key`, `severity`, `summary` and `detail`. Only `ng-template`s named `#message` and `#headless` SHALL be used as its templates.

#### Scenario OVL-020.S1: Key filter

- **Given** `<med-toast key="a">`
- **When** a message with key `b` is shown
- **Then** this instance does not display it

#### Scenario OVL-020.S2: Separate stacks

- **Given** `<med-toast key="a" position="top-left">` and `<med-toast key="b" position="bottom-right">`
- **When** a message is shown for each key
- **Then** two stacks are shown, one at each position, each with its own message

#### Scenario OVL-020.S3: Host life

- **Given** `<med-toast [life]="1000">`
- **When** a message is shown without `life` or `sticky`
- **Then** it is removed after 1000 ms

#### Scenario OVL-020.S4: Destroyed host

- **Given** a `<med-toast>` host showing a toast
- **When** the host is destroyed
- **Then** its stack is removed from the page

#### Scenario OVL-020.S5: Template queries

- **Given** a `<med-toast>` with plain elements named `#message` and `#headless`
- **When** a message is shown
- **Then** it renders with its plain summary and detail and its close button
