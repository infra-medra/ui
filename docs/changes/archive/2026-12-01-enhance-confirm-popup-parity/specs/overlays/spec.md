# Delta: Overlays

**Capability:** `overlays`

## ADDED Requirements

### REQ OVL-030: Confirm popup docs page

The ConfirmPopup docs page SHALL list, in its "On this page" index, the sections Basic, Template, Headless, Declarative, Focus, Behavior and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table.

#### Scenario OVL-030.S1: Every section works

- **Given** the ConfirmPopup docs page
- **When** a visitor opens each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic resolves accept and reject next to its trigger, Template shows its custom content and button icons, Headless closes from its own button, Declarative renders its host's content template, Focus opens a single-button popup with focus on that button, Behavior stays open on Escape, and Accessibility opens a modal `alertdialog` described by its message, sets `aria-expanded` on the trigger, keeps Tab inside the popup and returns focus to the trigger after Escape

## MODIFIED Requirements

### REQ OVL-012: Confirm popup

The confirm popup service SHALL show a confirmation anchored to an origin element, with `role="alertdialog"`, `aria-modal="true"`, a severity icon, and default "Yes"/"No" labels. `aria-describedby` SHALL reference the element holding the message (the plain message or the `contentTemplate` wrapper) and SHALL be absent for a headless popup. It SHALL resolve true on accept, false on reject and undefined on Escape, with the same severity defaults, visibility flags and `defaultFocus` rules (default reject, with `accept` or `none`) as the confirm dialog. Focus SHALL stay inside the popup while it is open and start on the `defaultFocus` target; with `none` it SHALL start on the popup itself. `closeOnEscape` false SHALL keep the popup open on Escape. `acceptIcon`/`rejectIcon` SHALL render the named icon inside the respective button before its label. While open, the origin element SHALL have `aria-expanded="true"` and `aria-controls` referencing the popup, and both SHALL return to their previous values on close. A `contentTemplate` SHALL replace icon and message; a `headlessTemplate` SHALL replace everything including buttons with accept/reject callbacks. A declarative `med-confirm-popup` SHALL handle only calls with an exactly matching key, SHALL supply its inputs (including `acceptIcon`, `rejectIcon` and `closeOnEscape`) as defaults that the call's own options override, and SHALL use only `ng-template` elements named `#content` or `#headless` as its templates.

#### Scenario OVL-012.S1: Anchored and accessible

- **Given** a confirm popup opened from a button
- **When** it is shown
- **Then** it is positioned relative to that button and not centered
- **And** it has `role="alertdialog"` described by its message

#### Scenario OVL-012.S2: Headless accept

- **Given** a confirm popup with a headless template
- **When** the template calls its accept callback
- **Then** the popup resolves true

#### Scenario OVL-012.S3: Button icons

- **Given** a confirm popup opened with `acceptIcon` "check" and `rejectIcon` "x-mark"
- **When** it is rendered
- **Then** the accept button holds a "check" icon before its "Yes" label
- **And** the reject button holds an "x-mark" icon before its "No" label

#### Scenario OVL-012.S4: Escape disabled

- **Given** a confirm popup opened with `closeOnEscape` false
- **When** the user presses Escape
- **Then** the popup stays open
- **And** pressing reject still closes it and resolves false

#### Scenario OVL-012.S5: Trigger state

- **Given** a button with no `aria-expanded` attribute
- **When** a confirm popup opens from it
- **Then** the button has `aria-expanded="true"` and `aria-controls` equal to the popup's id
- **And** after the popup closes the button has no `aria-expanded` or `aria-controls` attribute

#### Scenario OVL-012.S6: Modal focus

- **Given** a confirm popup opened with defaults
- **When** the focus trap places the initial focus
- **Then** the popup has `aria-modal="true"` and the reject button has focus
- **And** with `defaultFocus` "accept" the accept button has focus instead

#### Scenario OVL-012.S7: Described content template

- **Given** a confirm popup opened with a `contentTemplate`
- **When** it is rendered
- **Then** its `aria-describedby` references the element that holds the template's content
- **But** a popup opened with a `headlessTemplate` has no `aria-describedby`

#### Scenario OVL-012.S8: Host defaults and templates

- **Given** a `<med-confirm-popup key="a">` with `closeOnEscape` false and `acceptIcon` "check"
- **When** a confirm call with key `a` opens and the user presses Escape
- **Then** the popup stays open and its accept button holds a "check" icon
- **But** a call with key `a` and `closeOnEscape` true closes on Escape
