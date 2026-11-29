# Delta: Feedback and Status

**Capability:** `feedback-and-status`

## MODIFIED Requirements

### REQ FBK-002: Message closing

`med-message` SHALL render a close button (labeled by `closeLabel`, default "Close") only when `closable` is true. Activating it, or the elapse of `life` milliseconds, SHALL emit `closed`. The component SHALL NOT remove itself, and SHALL NOT auto-close when `life` is unset; destroying it SHALL cancel a pending `life` timer. When rendered on the server, a message with `life` set SHALL render and SHALL NOT start the `life` timer.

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
