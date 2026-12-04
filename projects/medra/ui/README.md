# @medra.dev/ui

Angular UI components built with signals and standalone APIs. No NgModules and no
zone.js requirement. Styling uses design tokens and Tailwind CSS, with a dark theme
under the `dark` class. Works in both client-side (SPA) and SSR Angular apps without
`provideAnimationsAsync()`.

## Install

```bash
npm install @medra.dev/ui @angular/cdk
```

Add the stylesheet to your application's styles in `angular.json`:

```json
"styles": [
  "node_modules/@medra.dev/ui/styles.css",
  "src/styles.css"
]
```

## Icons

Default component icons use Font Awesome 7.3.1 CSS classes. Include the stylesheet in
`src/index.html`:

```html
<link
  rel="stylesheet"
  href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.3.1/css/all.min.css"
  crossorigin="anonymous"
  referrerpolicy="no-referrer"
/>
```

To register custom SVG icons instead, call `provideIcons()` in `app.config.ts`.

## Use

Components and directives are standalone: import what you use.

```ts
import { Component } from '@angular/core';
import { ButtonDirective } from '@medra.dev/ui';

@Component({
  selector: 'app-example',
  imports: [ButtonDirective],
  template: `<button medButton>Save</button>`,
})
export class Example {}
```

## Theming & dark mode

- **Dark mode:** toggle the `dark` class on `<html>` (`document.documentElement.classList.toggle('dark')`).
- **Brand color & icon size:** override `--color-brand-50` through `--color-brand-950` or `--icon-size` (default `1rem`) in `src/styles.css`.

## Versioning

The major version of `@medra.dev/ui` always equals the Angular major it supports, so
`21.x` targets Angular 21. Older Angular lines are maintained on `release/<major>`
branches. Release notes are in [CHANGELOG.md](CHANGELOG.md).

## Peer dependencies

Required: `@angular/core`, `@angular/common`, `@angular/platform-browser` and
`@angular/cdk` (`^21.2.0`). Optional: `@angular/router` (router-aware menu links) and
`chart.js` (the chart component).

## Changelog

Full release notes are maintained in [CHANGELOG.md](CHANGELOG.md).

Highlights in the upcoming `21.1.0` release:

- **Font Awesome 7.3.1 default icons:** replaces bundled Heroicons with Font Awesome CSS classes (`fa-solid` / `fa-regular`), while keeping `provideIcons()` for custom SVGs and icon definitions.
- **Icon sizing & alignment:** sets default `--icon-size` to `1rem` (`16px`), scales `--icon-size` automatically across `Button` sizes (`sm`, `default`, `lg`), and polishes `IconField`, `Checkbox`, `Rating`, and `Paginator` icon proportions.
- **Accessibility & polish:** WCAG 2.1 AA (4.5:1) contrast across severity colors, `FloatLabel` spacing refinements, `DataTable` frozen-row backgrounds, and expanded component parity.

## License

[MIT](LICENSE)
