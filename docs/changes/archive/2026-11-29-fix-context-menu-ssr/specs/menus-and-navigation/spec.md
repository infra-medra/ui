# Delta: Menus and Navigation

**Capability:** `menus-and-navigation`

## MODIFIED Requirements

### REQ NAV-010: Context menu global scope and long press

With `global` set, a right-click anywhere in the document SHALL open the context menu once (no double open on the decorated element); without it, right-clicking elsewhere SHALL do nothing. Holding a touch for `pressDelay` milliseconds SHALL open the menu at the touch point, releasing earlier SHALL cancel it, and a custom `pressDelay` SHALL change the required duration. When rendered on the server, a context menu with `global` set SHALL render without errors and SHALL NOT register any document-level listener.

#### Scenario NAV-010.S1: Cancelled long press

- **Given** a touch has started on the host
- **When** the touch ends before the delay elapses
- **Then** no menu opens

#### Scenario NAV-010.S2: Global context menu on the server

- **Given** a context menu with `global` set, rendered on the server platform
- **When** change detection runs
- **Then** rendering completes without an error
- **And** no `contextmenu` listener is added to the document
