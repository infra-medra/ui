---
"@medra.dev/ui": minor
---

SpeedDial: the main button now opens a named `role="menu"` of `menuitem` actions (`aria-haspopup`, `aria-controls`), and an open dial closes on a pointer press outside it (`hideOnClickOutside`, default `true`; set `false` for the previous behavior). New inputs `tooltipPosition`, `ariaLabelledBy`, `buttonClass`, `maskClass` and `rotateAnimation`; `#button` and `#item` templates; diagonal `direction` values for quarter circles; and actions honor `routerLink`, `url`, `target` and `visible`.
