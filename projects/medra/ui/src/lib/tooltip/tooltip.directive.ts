import { DOCUMENT } from '@angular/common';
import { Directive, ElementRef, OnDestroy, TemplateRef, booleanAttribute, effect, inject, input, numberAttribute, signal } from '@angular/core';
import { ConnectedPosition } from '@angular/cdk/overlay';
import { OverlayHandle, OverlayService } from '../overlay/overlay.service';
import { TooltipPanelComponent } from './tooltip-panel.component';

export type TooltipPosition = 'top' | 'bottom' | 'left' | 'right';
export type TooltipEvent = 'hover' | 'focus' | 'both';

/** Primary side first, opposite side as the one fallback if it doesn't fit. */
const POSITIONS: Record<TooltipPosition, ConnectedPosition[]> = {
  top: [
    { originX: 'center', originY: 'top', overlayX: 'center', overlayY: 'bottom', offsetY: -8 },
    { originX: 'center', originY: 'bottom', overlayX: 'center', overlayY: 'top', offsetY: 8 },
  ],
  bottom: [
    { originX: 'center', originY: 'bottom', overlayX: 'center', overlayY: 'top', offsetY: 8 },
    { originX: 'center', originY: 'top', overlayX: 'center', overlayY: 'bottom', offsetY: -8 },
  ],
  left: [
    { originX: 'start', originY: 'center', overlayX: 'end', overlayY: 'center', offsetX: -8 },
    { originX: 'end', originY: 'center', overlayX: 'start', overlayY: 'center', offsetX: 8 },
  ],
  right: [
    { originX: 'end', originY: 'center', overlayX: 'start', overlayY: 'center', offsetX: 8 },
    { originX: 'start', originY: 'center', overlayX: 'end', overlayY: 'center', offsetX: -8 },
  ],
};

let nextTooltipId = 0;

/** Connected positions for `side`, with `offsetX`/`offsetY` added to the primary and the fallback position alike. */
function positionsFor(side: TooltipPosition, offsetX: number, offsetY: number): ConnectedPosition[] {
  return POSITIONS[side].map((position) => ({
    ...position,
    offsetX: (position.offsetX ?? 0) + offsetX,
    offsetY: (position.offsetY ?? 0) + offsetY,
  }));
}

/**
 * Tooltip primitive (Tier 1) as an attribute directive (`[medTooltip]="text"`) on any host element,
 * rather than a wrapping component, so it does not change the host's tag or semantics.
 *
 * **Triggers.** Shown on `mouseenter`/`focus` and hidden on `mouseleave`/`blur` by default
 * (`tooltipEvent: 'both'`), so the content shown on hover is also reachable from the keyboard
 * (WCAG 1.4.13). `tooltipEvent` restricts it to `'hover'` or `'focus'`.
 *
 * **Touch is a separate path.** Mobile browsers synthesize `mouseenter` and `click` for a tap but
 * never a matching `mouseleave`, which would leave the tooltip stuck open. The real `pointerType`
 * of `pointerdown` tells touch and mouse apart, so a touch-opened tooltip closes on a second tap on
 * the trigger or a tap anywhere else (`closeOnOutsideClick`) instead of on `mouseleave`.
 *
 * **Content** is plain text, rendered by interpolation in `TooltipPanelComponent`, or a
 * `TemplateRef`; never `innerHTML`, so there is no HTML surface to sanitize. An open tooltip
 * follows later changes to its content and `tooltipClass`, and closes when `tooltipDisabled`
 * becomes true or its content becomes empty.
 *
 * **`aria-describedby`.** While open, the tooltip's id is appended to the host's own
 * `aria-describedby`, and on close only that id is removed from the attribute's current value, so a
 * hint or error message the host references, even one bound while the tooltip was open, keeps
 * being read.
 *
 * **`autoHide`** (default `true`) hides the tooltip once the pointer leaves the host. With `false`,
 * moving the pointer onto the tooltip within `hideDelay` cancels the pending hide, and leaving the
 * tooltip schedules it again, so its text can be read or selected, whether it opened on hover or on
 * focus. A `tooltipEvent: 'focus'` tooltip ignores the pointer and closes on blur, and a
 * touch-opened one keeps its tap lifecycle.
 *
 * **`hideOnEscape`** (default `true`) closes an open tooltip on Escape wherever focus is, through a
 * `document` listener attached only while a tooltip is open.
 *
 * **`showOnEllipsis`** (default `false`) shows the tooltip only when the host's content is truncated
 * (`offsetWidth < scrollWidth || offsetHeight < scrollHeight`), checked on each show trigger.
 *
 * **`life`** hides an open tooltip after that many ms even while it is hovered or focused, counted
 * from when it becomes visible. Unset (`null`, the default) means no auto-hide.
 *
 * **`tooltipClass`** is merged over the panel's base classes (see `TooltipPanelComponent`); **`tooltipOffsetX`/`tooltipOffsetY`**
 * shift the panel by that many pixels on whichever side it lands.
 */
@Directive({
  selector: '[medTooltip]',
  standalone: true,
  host: {
    '(pointerdown)': 'onPointerDown($event)',
    '(mouseenter)': 'onHoverShow()',
    '(mouseleave)': 'onHoverHide()',
    '(focus)': 'onFocusShow()',
    '(blur)': 'onFocusHide()',
    '(click)': 'onClick()',
  },
})
export class TooltipDirective implements OnDestroy {
  private readonly document = inject(DOCUMENT);
  private readonly elementRef = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly overlayService = inject(OverlayService);

  readonly medTooltip = input<string | TemplateRef<unknown>>('');
  readonly tooltipPosition = input<TooltipPosition>('top');
  readonly tooltipEvent = input<TooltipEvent>('both');
  readonly tooltipDisabled = input(false, { transform: booleanAttribute });
  readonly showDelay = input(0, { transform: numberAttribute });
  readonly hideDelay = input(150, { transform: numberAttribute });
  readonly hideOnEscape = input(true, { transform: booleanAttribute });
  readonly showOnEllipsis = input(false, { transform: booleanAttribute });
  /** Auto-hides after this many ms once shown, independent of `mouseleave`/`blur`. Default `null`: no auto-hide, unchanged from before this input existed. */
  readonly life = input<number | null>(null);
  /** Hides the tooltip when the pointer leaves the host. `false` keeps it open while the pointer is over the tooltip. Default: `true`. */
  readonly autoHide = input(true, { transform: booleanAttribute });
  /** Classes merged over the panel's base classes, e.g. a width. */
  readonly tooltipClass = input('');
  /** Extra horizontal shift of the panel, in pixels. Default: `0`. */
  readonly tooltipOffsetX = input(0, { transform: numberAttribute });
  /** Extra vertical shift of the panel, in pixels. Default: `0`. */
  readonly tooltipOffsetY = input(0, { transform: numberAttribute });

  protected readonly panelId = `med-tooltip-${nextTooltipId++}`;
  protected readonly isOpen = signal(false);

  private handle: OverlayHandle<TooltipPanelComponent, void> | null = null;
  private showTimeoutId: ReturnType<typeof setTimeout> | undefined;
  private hideTimeoutId: ReturnType<typeof setTimeout> | undefined;
  private lifeTimeoutId: ReturnType<typeof setTimeout> | undefined;
  /** Set from the real `pointerdown` that started the current gesture — see the class doc. */
  private lastPointerWasTouch = false;
  /** Whether the *currently open* tooltip was opened via `lastPointerWasTouch` — checked on later events (e.g. `mouseleave`) where `lastPointerWasTouch` may already reflect a different, more recent pointer. */
  private openedViaTouch = false;

  constructor() {
    // See class doc's "hideOnEscape" section.
    effect((onCleanup) => {
      if (!this.isOpen() || !this.hideOnEscape()) {
        return;
      }
      const handler = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          this.hide();
        }
      };
      this.document.addEventListener('keydown', handler);
      onCleanup(() => this.document.removeEventListener('keydown', handler));
    });

    // Keeps an open tooltip in step with its inputs.
    effect(() => {
      const content = this.medTooltip();
      const panelClass = this.tooltipClass();
      const disabled = this.tooltipDisabled();
      const handle = this.handle;
      if (disabled || !content) {
        // Also cancels a show still waiting for `showDelay`.
        this.clearTimers();
        this.hide();
        return;
      }
      if (!this.isOpen() || !handle) {
        return;
      }
      this.setPanelContent(handle, content);
      handle.componentRef.setInput('panelClass', panelClass);
    });
  }

  protected onPointerDown(event: PointerEvent): void {
    this.lastPointerWasTouch = event.pointerType === 'touch';
  }

  protected onHoverShow(): void {
    if (this.tooltipEvent() === 'focus') {
      return;
    }
    this.onShowTrigger();
  }

  protected onHoverHide(): void {
    if (this.tooltipEvent() === 'focus') {
      return;
    }
    this.onHideTrigger();
  }

  protected onFocusShow(): void {
    if (this.tooltipEvent() === 'hover') {
      return;
    }
    this.onShowTrigger();
  }

  protected onFocusHide(): void {
    if (this.tooltipEvent() === 'hover') {
      return;
    }
    this.onHideTrigger();
  }

  protected onShowTrigger(): void {
    this.clearTimers();
    if (this.tooltipDisabled() || !this.medTooltip()) {
      return;
    }
    if (this.showOnEllipsis() && !this.hasEllipsis()) {
      return;
    }
    const touch = this.lastPointerWasTouch;
    this.showTimeoutId = setTimeout(() => this.show(touch), this.showDelay());
  }

  /** See class doc's "showOnEllipsis" section. */
  private hasEllipsis(): boolean {
    const el = this.elementRef.nativeElement;
    return el.offsetWidth < el.scrollWidth || el.offsetHeight < el.scrollHeight;
  }

  protected onHideTrigger(): void {
    this.clearTimers();
    if (this.openedViaTouch) {
      // No real `mouseleave` on a touchscreen — closing here anyway (from
      // the synthetic one some browsers still fire) would race the tap-driven
      // lifecycle below. `closeOnOutsideClick`/tapping the trigger again is
      // what actually closes a touch-opened tooltip.
      return;
    }
    this.hideTimeoutId = setTimeout(() => this.hide(), this.hideDelay());
  }

  /**
   * Tapping the trigger again toggles a touch-opened tooltip closed —
   * mirrors tapping any other open-on-tap overlay in this library (Select,
   * Menu, ...) a second time. Irrelevant for a real mouse click, which hover
   * already shows/hides correctly around.
   *
   * `clearTimers()` matters here: mobile browsers fire `mouseenter` on
   * *every* tap, even a repeat tap on an already-"hovered" element — so
   * `onShowTrigger()` (called just before this, same gesture) always queues
   * another `show()` first, relying on `show()`'s own `if (this.handle)
   * return` guard to no-op it while still open. Without cancelling that
   * queued call here, it would fire moments after `hide()` closes the
   * overlay below — by then `this.handle` is already `null` again — and
   * silently reopen the tooltip this tap was meant to close.
   */
  protected onClick(): void {
    if (this.openedViaTouch && this.isOpen()) {
      this.clearTimers();
      this.hide();
    }
  }

  ngOnDestroy(): void {
    this.clearTimers();
    clearTimeout(this.lifeTimeoutId);
    this.handle?.close();
  }

  private show(touch: boolean): void {
    if (this.handle || this.tooltipDisabled() || !this.medTooltip()) {
      return;
    }
    this.isOpen.set(true);
    this.openedViaTouch = touch;

    const life = this.life();
    if (life !== null) {
      this.lifeTimeoutId = setTimeout(() => this.hide(), life);
    }

    const handle = this.overlayService.openConnected<TooltipPanelComponent, void>(this.elementRef.nativeElement, TooltipPanelComponent, {
      positions: positionsFor(this.tooltipPosition(), this.tooltipOffsetX(), this.tooltipOffsetY()),
      hasBackdrop: false,
      closeOnOutsideClick: touch,
      trapFocus: false,
      // A tooltip opens on mere hover/focus of its trigger — DOM focus
      // never actually moves into it (`trapFocus: false`, nothing inside is
      // focusable). Restoring focus on close (`OverlayService`'s default,
      // meant for Dialog/Select/Menu where focus really did move) would
      // instead forcibly refocus whatever was focused back when *this*
      // tooltip opened — potentially stealing focus away from wherever the
      // user has since moved to, which real-world testing showed cascading
      // into a chain of tooltips re-triggering each other's focus/blur
      // handlers and getting stuck open.
      restoreFocus: false,
      panelClass: [],
    });
    this.handle = handle;
    this.setPanelContent(handle, this.medTooltip());
    handle.componentRef.setInput('panelId', this.panelId);
    handle.componentRef.setInput('panelClass', this.tooltipClass());
    this.addDescribedBy();

    const removePointerListeners = !touch && !this.autoHide() && this.tooltipEvent() !== 'focus' ? this.keepOpenWhileHovered(handle.overlayRef.overlayElement) : () => undefined;

    handle.closed$.subscribe(() => {
      removePointerListeners();
      this.restoreDescribedBy();
      this.isOpen.set(false);
      this.handle = null;
    });
  }

  private setPanelContent(handle: OverlayHandle<TooltipPanelComponent, void>, content: string | TemplateRef<unknown>): void {
    if (content instanceof TemplateRef) {
      handle.componentRef.setInput('template', content);
      handle.componentRef.setInput('text', null);
    } else {
      handle.componentRef.setInput('text', content);
      handle.componentRef.setInput('template', null);
    }
  }

  /** See the class doc's "autoHide" section. Returns a function that removes the listeners. */
  private keepOpenWhileHovered(panel: HTMLElement): () => void {
    const enter = () => this.clearTimers();
    const leave = () => {
      this.clearTimers();
      this.hideTimeoutId = setTimeout(() => this.hide(), this.hideDelay());
    };
    panel.addEventListener('mouseenter', enter);
    panel.addEventListener('mouseleave', leave);
    return () => {
      panel.removeEventListener('mouseenter', enter);
      panel.removeEventListener('mouseleave', leave);
    };
  }

  /** See the class doc's "aria-describedby" section. */
  private addDescribedBy(): void {
    const host = this.elementRef.nativeElement;
    host.setAttribute('aria-describedby', [...this.describedByIds(), this.panelId].join(' '));
  }

  /** Removes only the tooltip's id from the current value, keeping anything the host set meanwhile. */
  private restoreDescribedBy(): void {
    const host = this.elementRef.nativeElement;
    const ids = this.describedByIds();
    if (ids.length) {
      host.setAttribute('aria-describedby', ids.join(' '));
    } else {
      host.removeAttribute('aria-describedby');
    }
  }

  /** The host's current `aria-describedby` ids, without the tooltip's own. */
  private describedByIds(): string[] {
    const value = this.elementRef.nativeElement.getAttribute('aria-describedby') ?? '';
    return value.split(/\s+/).filter((id) => id && id !== this.panelId);
  }

  private hide(): void {
    clearTimeout(this.lifeTimeoutId);
    this.handle?.close();
  }

  private clearTimers(): void {
    clearTimeout(this.showTimeoutId);
    clearTimeout(this.hideTimeoutId);
  }
}
