# Delta: Content Containers

**Capability:** `content-containers`

## ADDED Requirements

### REQ CNT-107: Divider docs page

The Divider docs page SHALL list, in its "On this page" index, the sections Basic, Vertical, Type, Content, Custom and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table.

#### Scenario CNT-107.S1: Every section works

- **Given** the Divider docs page
- **When** a visitor views each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic shows horizontal lines spanning their container; Vertical shows vertical lines with a visible height between items; Type shows a solid, a dashed and a dotted line; Content shows each label with a visible line on both sides, its first label near the start, its second centered and its third near the end, and its dashed divider drawn dashed on both sides; Custom shows a line whose color differs from Basic's; Accessibility shows dividers with `role="separator"` and the `aria-orientation` of their orientation

## MODIFIED Requirements

### REQ CNT-009: Divider

`med-divider` SHALL render with `role="separator"` and `aria-orientation` matching `orientation` (`horizontal` by default, or `vertical`). It SHALL render two line segments around a content wrapper that projects its content; without content the wrapper and the trailing segment SHALL be hidden and the leading segment SHALL span the divider as one unbroken line. `type` `solid` SHALL render the segments as filled lines and `dashed`/`dotted` as border-based lines, with or without content. `align` (`start`, `center` by default, `end`) SHALL place the content in both orientations: `center` lets both segments grow equally, `start` keeps the leading segment short and fixed, and `end` keeps the trailing segment short and fixed. The segments' color SHALL come from the `--med-divider-color` custom property, falling back to the surface tokens in light and dark mode. A consumer `class` SHALL be merged onto the host and `contentClass` onto the content wrapper.

#### Scenario CNT-009.S1: Defaults

- **Given** a divider with no inputs and no content
- **When** it renders
- **Then** it is a full-width horizontal divider with `role="separator"` and `aria-orientation="horizontal"`
- **And** its segments are solid filled lines, its content wrapper is empty and hidden, its leading segment grows to span the divider and its trailing segment is hidden

#### Scenario CNT-009.S2: Vertical

- **Given** a divider with `orientation="vertical"`
- **When** it renders
- **Then** it is a full-height column with `aria-orientation="vertical"` and both segments are vertical lines

#### Scenario CNT-009.S3: Aligned content

- **Given** a divider with projected text "OR"
- **When** `align` is `start`, then `center`, then `end`
- **Then** the text sits in the content wrapper between the two segments
- **And** with `start` the leading segment is short and fixed and the trailing one grows; with `center` both grow; with `end` the trailing segment is short and fixed and the leading one grows

#### Scenario CNT-009.S4: Content centered by default

- **Given** a divider with projected text and `align` unset
- **When** it renders
- **Then** both segments grow, so the text is centered

#### Scenario CNT-009.S5: Type with content

- **Given** a divider with projected text and `type="dashed"`, then `type="dotted"`, and `orientation` horizontal, then vertical
- **When** it renders
- **Then** both segments are dashed, then dotted, border-based lines on the side matching the orientation

#### Scenario CNT-009.S6: Line color property

- **Given** a divider with `class="[--med-divider-color:var(--color-brand-500)]"`
- **When** it renders
- **Then** the host carries that class and both segments read `--med-divider-color`, with `--color-surface-200` as the light fallback and `--color-surface-700` as the dark fallback

#### Scenario CNT-009.S7: Content class

- **Given** a divider with projected text and `contentClass="font-semibold"`
- **When** it renders
- **Then** the content wrapper carries `font-semibold` and keeps its default padding
