---
"@medra.dev/ui": minor
---

Breadcrumb: items accept `routerLink`, which wins over `url` and uses the same Router integration as the menus (`provideMedraMenuRouterLinks()` from `@medra.dev/ui/router`): the Router builds the `href` and a plain click navigates without a page reload. Items also accept `class`, merged onto their link or text. The `#item` template context (`BreadcrumbItemContext`) now includes `current` and `home`. Every separator, including a custom `#separator` template, is hidden from assistive technology, and links show a focus ring.
