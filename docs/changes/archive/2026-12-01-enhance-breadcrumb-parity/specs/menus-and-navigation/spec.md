# Delta: Menus and Navigation

**Capability:** `menus-and-navigation`

## ADDED Requirements

### REQ NAV-034: Breadcrumb docs page

The Breadcrumb docs page SHALL list, in its "On this page" index, the sections Basic, Home, Separator, Template, Router, Collapsed and Accessibility, each with an `h2` anchor `example-<id>`, prose, a working demo and a code block, followed by the API table.

#### Scenario NAV-034.S1: Every section works

- **Given** the Breadcrumb docs page
- **When** a visitor opens each section's demo
- **Then** each section is listed in "On this page" and shows its prose, demo and code block
- **And** Basic marks its last item as the current page, Home starts with an icon-only home link, Separator shows a hidden custom separator, Template shows a custom item, Router navigates through a `routerLink` item without a page reload, Collapsed expands its hidden levels, and Accessibility reaches each link with Tab and shows a focus ring

## MODIFIED Requirements

### REQ NAV-013: Breadcrumb items

`med-breadcrumb` SHALL render one list item per visible item in order inside a navigation landmark labelled "Breadcrumb" by default (`ariaLabel` overrides). Non-last enabled items SHALL be real links (with `target`) with a visible focus ring, disabled items SHALL be text with `aria-disabled`, and the last visible item SHALL always be text with `aria-current="page"`. A separator SHALL appear between items but never after the last visible one, including when the following item is hidden, and every separator SHALL be hidden from assistive technology. Clicking a link SHALL emit `itemSelect` with the item and the native event. Item icons SHALL render when provided, and an item's `class` SHALL be merged onto its link or text. A non-last enabled item with `routerLink` SHALL be a link whose `href` comes from the menu link strategy (`MED_MENU_LINK_STRATEGY`), taking precedence over `url`; a plain left click SHALL navigate through the strategy without a page reload and still emit `itemSelect`, and such a link SHALL never carry `aria-current`.

#### Scenario NAV-013.S1: Current page marker

- **Given** breadcrumb items where the last array entry has `visible: false`
- **When** it renders
- **Then** the last visible item carries `aria-current="page"`

#### Scenario NAV-013.S2: Hidden separators

- **Given** a breadcrumb with three items and a `#separator` template showing "/"
- **When** it renders
- **Then** both separators are inside elements with `aria-hidden="true"`

#### Scenario NAV-013.S3: Item class

- **Given** a breadcrumb whose first item has `class: 'font-semibold'` and whose last item has `class: 'italic'`
- **When** it renders
- **Then** the first item's link has `font-semibold` and the last item's text has `italic`

#### Scenario NAV-013.S4: Focus ring

- **Given** a breadcrumb with a link item
- **When** it renders
- **Then** the link has `focus-visible` ring classes

#### Scenario NAV-013.S5: Router link

- **Given** a menu link strategy and a breadcrumb whose first item has `routerLink: '/projects'` and `url: '/old'`
- **When** the user left-clicks the first item
- **Then** its `href` is the strategy's `href` for `/projects`, the strategy navigates to `/projects`, the click's default action is prevented and `itemSelect` is emitted
- **And** the link has no `aria-current`

### REQ NAV-014: Breadcrumb home and templates

`home` SHALL render a leading icon-only link (default icon "home", `homeAriaLabel` "Home" as accessible name; a custom icon and label allowed), followed by its own separator unless there are no items; a disabled home SHALL be non-link text; clicking it SHALL emit `itemSelect` with the home item. `itemTemplate` SHALL replace the inner content of every item including home while keeping the link and `aria-current` wrapper, and SHALL receive the item as `$implicit`, `current` (true only for the last visible item) and `home` (true only for the home item). `separatorTemplate` SHALL replace the default separator.

#### Scenario NAV-014.S1: Home only

- **Given** a breadcrumb with `home` and an empty items list
- **When** it renders
- **Then** only the home link is shown and no trailing separator appears

#### Scenario NAV-014.S2: Template context

- **Given** a breadcrumb with `home`, two items and an `#item` template that prints `current` and `home`
- **When** it renders
- **Then** the home item gets `home` true and `current` false, the first item gets both false, and the last item gets `current` true and `home` false
