# Delta: Overlays

**Capability:** `overlays`

## ADDED Requirements

### REQ OVL-029: Confirm dialog docs page

The ConfirmDialog docs page SHALL list, in its "On this page" index, the sections Basic, Position, Template, Headless, Declarative, Behavior, Draggable and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table.

#### Scenario OVL-029.S1: Every section works

- **Given** the ConfirmDialog docs page
- **When** a visitor opens each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic resolves accept and reject, Position opens at the chosen edge, Template shows its custom message and button icons, Headless closes from its own button, Declarative renders its host's message template, Behavior stays open on Escape and on a backdrop click, Draggable moves when its header is dragged, and Accessibility opens an `alertdialog` named by its header and described by its message, with focus back on the trigger after closing

## MODIFIED Requirements

### REQ OVL-010: Confirm dialog

The confirm dialog service (`confirm(options)`) SHALL show a header, message and severity icon with accept and reject buttons labelled "Yes" and "No" by default (customizable). `closed$` SHALL resolve true on accept, false on reject and undefined when dismissed (for example by Escape). The accept button SHALL be `danger` severity when the dialog severity is danger and `primary` otherwise unless `acceptSeverity` overrides it. `acceptVisible`/`rejectVisible` SHALL hide the respective button. `acceptIcon`/`rejectIcon` SHALL render the named icon inside the respective button before its label. Position, draggable, `closeOnEscape`, `dismissableMask`, `modal` and `breakpoints` options SHALL be forwarded to the dialog. The dialog SHALL expose `role="alertdialog"` and, unless a headless template replaces its body, `aria-describedby` referencing the element that holds its message.

#### Scenario OVL-010.S1: Accept and reject

- **Given** an open confirm dialog
- **When** the user presses the accept button
- **Then** `closed$` emits true
- **And** pressing reject instead emits false

#### Scenario OVL-010.S2: Dismissal

- **Given** an open confirm dialog
- **When** the user presses Escape
- **Then** `closed$` emits undefined

#### Scenario OVL-010.S3: Non-dismissable confirmation

- **Given** a confirm dialog opened with `closeOnEscape` false and `dismissableMask` false
- **When** the user presses Escape and then clicks the backdrop
- **Then** the dialog stays open
- **And** pressing reject still closes it and `closed$` emits false

#### Scenario OVL-010.S4: Alert dialog described by its message

- **Given** a confirm dialog opened with a header and the message "Delete the file?"
- **When** it is rendered
- **Then** the shell has `role="alertdialog"` and `aria-labelledby` referencing the header
- **And** its `aria-describedby` references an element whose text is "Delete the file?"

#### Scenario OVL-010.S5: Button icons

- **Given** a confirm dialog opened with `acceptIcon` "check" and `rejectIcon` "x-mark"
- **When** it is rendered
- **Then** the accept button holds a "check" icon before its "Yes" label
- **And** the reject button holds an "x-mark" icon before its "No" label

### REQ OVL-011: Confirm dialog focus and custom templates

The confirm dialog SHALL focus the reject button on open by default; `defaultFocus` MAY select `accept`, `close` (header close button) or `none`, and when the requested button is hidden focus SHALL fall to the visible one. A `messageTemplate` SHALL replace the plain message while keeping icon and buttons; a `headlessTemplate` SHALL replace everything including icon and buttons, SHALL take precedence over `messageTemplate`, and SHALL provide accept and reject callbacks resolving true and false. A declarative `med-confirm-dialog` SHALL respond only to calls whose key exactly matches its `key`, SHALL supply its inputs (including `closeOnEscape`, `dismissableMask`, `modal`, `breakpoints`, `acceptIcon` and `rejectIcon`) as defaults that the call's own options override, and SHALL use only `ng-template` elements named `#content`, `#message` or `#headless` as its templates.

#### Scenario OVL-011.S1: Safe default focus

- **Given** a confirm dialog opened with defaults
- **When** it appears
- **Then** the reject button has focus

#### Scenario OVL-011.S2: Key matching

- **Given** a `<med-confirm-dialog key="a">` and a confirm call with key `ab`
- **When** the call is made
- **Then** the declarative instance does not handle it

#### Scenario OVL-011.S3: Host defaults

- **Given** a `<med-confirm-dialog key="a">` with `closeOnEscape` false and `acceptIcon` "check"
- **When** a confirm call with key `a` opens and the user presses Escape
- **Then** the dialog stays open and its accept button holds a "check" icon
- **But** a call with key `a` and `closeOnEscape` true closes on Escape
