import { Injectable, inject } from '@angular/core';
import { MESSAGE_SEVERITY_ICON, MESSAGE_SEVERITY_ICON_CLASS } from '../message/message.styles';
import { OverlayHandle, OverlayService } from '../overlay/overlay.service';
import type { ConfirmPopupComponent } from './confirm-popup.component';
import { ConfirmPopupContentComponent } from './confirm-popup-content.component';
import { ConfirmPopupOptions } from './confirm-popup.types';

const CONFIRM_POPUP_PANEL_CLASS = [
  'w-72',
  'rounded-lg',
  'border',
  'border-surface-200',
  'bg-surface-0',
  'p-4',
  'shadow-overlay-lg',
  'dark:border-surface-700',
  'dark:bg-surface-800',
];

let nextPopupId = 0;

/**
 * ConfirmPopup primitive (Tier 3): same icon + message + Accept/Reject shape as
 * `ConfirmDialogService`, but anchored to a trigger element through
 * `OverlayService.openConnected()`, with no backdrop, instead of the dialog's centered stack. Use
 * it for a lightweight "are you sure?" next to the control that triggered it; use
 * `ConfirmDialogService` when the action warrants blocking the whole page.
 *
 * `confirm()` takes the trigger element explicitly (`origin`), as `MenuComponent.open()` and
 * `PopoverComponent.open()` do, and returns an `OverlayHandle` whose `closed$` resolves `true` on
 * accept, `false` on reject and `undefined` on Escape or an outside click.
 *
 * The popup traps focus while open and returns it to the trigger on close. The trigger gets
 * `aria-expanded="true"` and `aria-controls` referencing the popup while it is open; both return to
 * their previous values when it closes. A trigger has at most one open popup: calling `confirm()`
 * again on it closes the open one first.
 *
 * A call with a `key` (or without one) reads the inputs of the `<med-confirm-popup>` host with the
 * same `key` as defaults, including its `#content` and `#headless` templates; the call's own
 * options win.
 */
@Injectable({ providedIn: 'root' })
export class ConfirmPopupService {
  private readonly overlayService = inject(OverlayService);
  private readonly hosts = new Set<ConfirmPopupComponent>();
  /** The popup open on each trigger, with the function that restores the trigger's ARIA attributes. */
  private readonly openByTrigger = new WeakMap<
    HTMLElement,
    { handle: OverlayHandle<ConfirmPopupContentComponent, boolean>; restoreTrigger: () => void }
  >();

  /** @internal */
  registerHost(host: ConfirmPopupComponent): void {
    this.hosts.add(host);
  }

  /** @internal */
  unregisterHost(host: ConfirmPopupComponent): void {
    this.hosts.delete(host);
  }

  private findHost(key?: string): ConfirmPopupComponent | undefined {
    for (const host of this.hosts) {
      if (host.key() === key) {
        return host;
      }
    }
    return undefined;
  }

  confirm(origin: HTMLElement, options: ConfirmPopupOptions): OverlayHandle<ConfirmPopupContentComponent, boolean> | null {
    const host = this.findHost(options.key);
    const severity = options.severity ?? host?.severity() ?? 'info';
    const acceptSeverity = options.acceptSeverity ?? host?.acceptSeverity() ?? (severity === 'danger' ? 'danger' : 'primary');

    this.closeOpenPopup(origin);

    const id = nextPopupId++;
    const popupId = `med-confirm-popup-${id}`;

    const handle = this.overlayService.openConnected<ConfirmPopupContentComponent, boolean>(origin, ConfirmPopupContentComponent, {
      panelClass: CONFIRM_POPUP_PANEL_CLASS,
      restoreFocus: true,
      trapFocus: true,
      closeOnEscape: options.closeOnEscape ?? host?.closeOnEscape() ?? true,
    });
    handle.componentRef.setInput('data', {
      message: options.message ?? host?.message() ?? '',
      iconName: options.icon ?? host?.icon() ?? MESSAGE_SEVERITY_ICON[severity],
      iconClass: MESSAGE_SEVERITY_ICON_CLASS[severity],
      acceptLabel: options.acceptLabel ?? host?.acceptLabel() ?? 'Yes',
      rejectLabel: options.rejectLabel ?? host?.rejectLabel() ?? 'No',
      acceptIcon: options.acceptIcon ?? host?.acceptIcon(),
      rejectIcon: options.rejectIcon ?? host?.rejectIcon(),
      acceptSeverity,
      rejectSeverity: options.rejectSeverity ?? host?.rejectSeverity() ?? 'secondary',
      acceptVisible: options.acceptVisible ?? host?.acceptVisible() ?? true,
      rejectVisible: options.rejectVisible ?? host?.rejectVisible() ?? true,
      defaultFocus: options.defaultFocus ?? host?.defaultFocus() ?? 'reject',
      popupId,
      messageId: `med-confirm-popup-message-${id}`,
      contentTemplate: options.contentTemplate ?? host?.contentTemplate(),
      headlessTemplate: options.headlessTemplate ?? host?.headlessTemplate(),
    });

    const restoreTrigger = this.markTriggerExpanded(origin, popupId);
    this.openByTrigger.set(origin, { handle, restoreTrigger });
    handle.closed$.subscribe({
      complete: () => {
        if (this.openByTrigger.get(origin)?.handle === handle) {
          this.openByTrigger.delete(origin);
          restoreTrigger();
        }
      },
    });

    handle.componentRef.instance.resolved.subscribe((result: boolean) => handle.close(result));

    return handle;
  }

  /**
   * A click on the trigger is not an outside click, so clicking it again while its popup is open
   * calls `confirm()` again. The open popup is closed first (resolving `undefined`), keeping one
   * popup per trigger, so the trigger's `aria-expanded` and `aria-controls` always describe the
   * popup that is actually open.
   */
  private closeOpenPopup(origin: HTMLElement): void {
    const open = this.openByTrigger.get(origin);
    if (!open) {
      return;
    }
    this.openByTrigger.delete(origin);
    open.restoreTrigger();
    open.handle.close();
  }

  /** Sets `aria-expanded` and `aria-controls` on the trigger and returns a function that puts back their previous values. */
  private markTriggerExpanded(origin: HTMLElement, popupId: string): () => void {
    const previous = {
      'aria-expanded': origin.getAttribute('aria-expanded'),
      'aria-controls': origin.getAttribute('aria-controls'),
    };
    origin.setAttribute('aria-expanded', 'true');
    origin.setAttribute('aria-controls', popupId);
    return () => {
      for (const [name, value] of Object.entries(previous)) {
        if (value === null) {
          origin.removeAttribute(name);
        } else {
          origin.setAttribute(name, value);
        }
      }
    };
  }
}
