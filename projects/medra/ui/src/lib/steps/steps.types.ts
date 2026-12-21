import type { MenuItemRouterLink } from '@medra.dev/ui/menu';
import type { StepState } from './steps.styles';

export interface StepItem {
  readonly label: string;
  readonly disabled?: boolean;
  /** Id of the element this step shows, rendered as `aria-controls` on an interactive step. */
  readonly controls?: string;
  /**
   * An in-app route, as a path (`'/checkout/payment'`) or router commands, resolved from the app
   * root. An enabled, interactive step with it renders as a link: the Router builds the `href`, a
   * plain click navigates without a page reload and sets `activeIndex`, and modified clicks or an
   * explicit `target` are left to the browser without changing `activeIndex`. The step is never marked as the current page; `activeIndex` still decides the
   * active step. Needs `provideMedraMenuRouterLinks()` from `@medra.dev/ui/router`, the same
   * integration the menus use; without it, rendering the step throws.
   */
  readonly routerLink?: MenuItemRouterLink;
  /** Forwarded to a `routerLink` step's `<a target>`. */
  readonly target?: string;
  /** Classes merged onto the step's button, link or span, replacing conflicting defaults. */
  readonly class?: string;
}

/** Context of a `stepTemplate`, which replaces a step's circle and label. */
export interface StepTemplateContext {
  /** The step item. */
  $implicit: StepItem;
  /** Position of the step. */
  index: number;
  /** `completed` before the active step, `active`, or `upcoming` after it. */
  state: StepState;
  /** Whether the step is disabled. */
  disabled: boolean;
}
