# Delta: Content Containers

**Capability:** `content-containers`
**ID prefix:** `CNT`

## ADDED Requirements

### REQ CNT-100: Galleria glassmorphic navigator relayout and hover visibility

`GalleriaComponent` SHALL render centered circular glassmorphic prev/next navigator buttons (`top-1/2 -translate-y-1/2`, `rounded-full`, `backdrop-blur-md`) with `outline` chevron icons, and SHALL hide them until hover/focus-within when `showItemNavigatorsOnHover` is `true`.

#### Scenario CNT-100.S1: Centered circular navigators and hover-only mode

- **Given** a `med-galleria` with multiple items and `showItemNavigatorsOnHover="true"`
- **When** it renders
- **Then** prev/next buttons use centered circular glassmorphic styling with `outline` icons and `group-hover` / `group-focus-within` visibility classes

### REQ CNT-101: Galleria indicator hover, caption, and itemClick

`GalleriaComponent` SHALL support `changeItemOnIndicatorHover` (switching `activeIndex` on indicator `mouseenter`), `showIndicatorsOnItem`, `GalleriaItem.title` caption overlay, and `(itemClick)` emission when clicking the main item.

#### Scenario CNT-101.S1: Indicator hover, caption scrim, and itemClick

- **Given** a `med-galleria` with `showIndicators="true"`, `changeItemOnIndicatorHover="true"`, and items with `title`
- **When** the user hovers the second indicator and clicks the main item container
- **Then** `activeIndex` updates to `1`, the second item's `title` renders in the caption overlay, and `itemClick` emits that item

### REQ CNT-102: Galleria custom templates

`GalleriaComponent` SHALL support projected `#item`, `#thumbnail`, `#caption`, `#header`, and `#footer` `<ng-template>` slots.

#### Scenario CNT-102.S1: Custom item, thumbnail, caption, header, and footer templates

- **Given** a `med-galleria` with `#item`, `#thumbnail`, `#caption`, `#header`, and `#footer` templates
- **When** it renders
- **Then** all five projected templates render in their respective slots
