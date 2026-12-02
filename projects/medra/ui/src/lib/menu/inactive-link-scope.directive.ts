import { Directive, inject } from '@angular/core';
import { MED_MENU_LINK_STRATEGY, MenuLinkStrategy } from './menu-link';

/**
 * The parent `MED_MENU_LINK_STRATEGY`, if any, with `isActive` always `false`, so the
 * `medMenuRouterLink` on the same link never adds `aria-current="page"` or the active colors.
 * Without a parent strategy it stays `null`, so the directive throws its configuration error.
 */
function inactiveLinkStrategy(): MenuLinkStrategy | null {
  const parent = inject(MED_MENU_LINK_STRATEGY, { optional: true, skipSelf: true });
  return parent
    ? {
        href: (link) => parent.href(link),
        navigate: (link) => parent.navigate(link),
        isActive: () => false,
      }
    : null;
}

/**
 * Internal (not exported from the public API): gives the `medMenuRouterLink` on the same `<a>` a
 * link strategy that never reports the route as active. Breadcrumb uses it because only its last
 * item, as text, is the current page; Steps uses it because a step's state comes from
 * `activeIndex`, marked with `aria-current="step"`. It is provided on the link element itself, not
 * on the component, because a consumer's template resolves its dependencies through the host
 * component, where even `viewProviders` are visible to it, but never through this `<a>`.
 */
@Directive({
  selector: 'a[medInactiveLinkScope]',
  standalone: true,
  providers: [{ provide: MED_MENU_LINK_STRATEGY, useFactory: inactiveLinkStrategy }],
})
export class InactiveLinkScopeDirective {}
