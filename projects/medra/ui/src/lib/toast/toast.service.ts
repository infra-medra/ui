import { Injectable, inject } from '@angular/core';
import { OverlayRef } from '@angular/cdk/overlay';
import { Observable, Subject } from 'rxjs';
import { GlobalOverlayPosition, OverlayService } from '../overlay/overlay.service';
import type { ToastComponent } from './toast.component';
import { ToastContainerComponent } from './toast-container.component';
import { ToastCloseEvent, ToastOptions } from './toast.types';

const DEFAULT_POSITION: GlobalOverlayPosition = 'top-right';
const DEFAULT_LIFE = 3000;

/**
 * Toast primitive (Trilha 3, pilot #5 — the ephemeral half of "Message/Toast").
 * Imperative service, same shape as Dialog's. Reuses OverlayService with a
 * non-centered position and no backdrop/focus-trap/outside-click-closes —
 * a toast stack must not block or get dismissed by interaction with the
 * rest of the page, only by its own timer or close button.
 *
 * **Stacks.** Each `<med-toast>` host has its own stack, created on its first message at
 * `position ?? host.position() ?? 'top-right'` and removed when the host is destroyed, so hosts
 * at different positions show toasts at the same time. With no host registered, calls share a
 * single stack. In both cases `position` belongs to the stack, not the message: the first call to
 * a stack picks where it lives, and a later call with a *different* `position` relocates that
 * same stack in place (`OverlayService.repositionGlobal`) rather than opening a second one —
 * existing messages and their timers stay untouched. `dismiss()` and `clear()` act on every stack.
 *
 * **Timing.** A toast's timer pauses while the pointer is over it or focus is inside it, and
 * restarts with its full `life` once both have left.
 *
 * **Events.** `closed$` emits a `ToastCloseEvent` when a user closes a toast (its close button or
 * a template's `onClose`) or its `life` runs out; the host that showed it emits the same event from
 * `(closed)`. `dismiss()` and `clear()` emit nothing, since the caller already knows.
 *
 * **`messageTemplate`/`headlessTemplate`**: the same `TemplateRef`-passed-as-option mechanism
 * `ConfirmDialogService`/`ConfirmPopupService` use, see `ConfirmDialogService`'s own doc for the
 * full reasoning behind that pattern. This service's architecture is fully imperative (one call per
 * toast, a single shared container), so per-call options are the closer fit: each
 * `show()`/`info()`/etc. call can carry its own template, applied to just that one message, not the
 * whole stack. See `ToastOptions`' own doc for the exact context shapes.
 */
@Injectable({ providedIn: 'root' })
export class ToastService {
  private readonly overlayService = inject(OverlayService);
  /** One stack per `<med-toast>` host, plus the shared stack under `null` for calls with no host. */
  private readonly stacks = new Map<ToastComponent | null, ToastStack>();
  private nextId = 0;
  private readonly hosts = new Set<ToastComponent>();
  private readonly closedSubject = new Subject<ToastCloseEvent>();

  /** Emits when a user closes a toast or its `life` runs out; not for `dismiss()` or `clear()`. */
  readonly closed$: Observable<ToastCloseEvent> = this.closedSubject.asObservable();

  /** @internal */
  registerHost(host: ToastComponent): void {
    this.hosts.add(host);
  }

  /** @internal */
  unregisterHost(host: ToastComponent): void {
    this.hosts.delete(host);
    const stack = this.stacks.get(host);
    if (stack) {
      this.stacks.delete(host);
      stack.container.clear();
      stack.close();
    }
  }

  private findHost(key?: string): ToastComponent | undefined {
    for (const host of this.hosts) {
      if (host.key() === key) {
        return host;
      }
    }
    return undefined;
  }

  add(options: ToastOptions = {}): number {
    return this.show(options);
  }

  /** Shows each message in order, as `show()` would, and returns their ids (`-1` for any dropped). */
  addAll(list: readonly ToastOptions[]): number[] {
    return list.map((options) => this.show(options));
  }

  show(options: ToastOptions = {}): number {
    const host = this.findHost(options.key);
    if (this.hosts.size > 0 && !host) {
      return -1;
    }

    const container = this.ensureStack(host ?? null, options.position ?? host?.position());
    const severity = options.severity ?? 'info';
    const preventDuplicates = options.preventDuplicates ?? host?.preventDuplicates() ?? false;
    if (
      preventDuplicates &&
      container.hasDuplicate({
        key: options.key,
        severity,
        summary: options.summary,
        detail: options.detail,
      })
    ) {
      return -1;
    }

    const id = this.nextId++;
    const sticky = options.sticky ?? false;
    container.push({
      id,
      key: options.key,
      sticky,
      severity,
      summary: options.summary,
      detail: options.detail,
      life: sticky ? 0 : (options.life ?? host?.life() ?? DEFAULT_LIFE),
      closable: options.closable ?? true,
      closeLabel: options.closeLabel ?? 'Close',
      icon: options.icon,
      styleClass: options.styleClass,
      data: options.data,
      messageTemplate: options.messageTemplate ?? host?.messageTemplate(),
      headlessTemplate: options.headlessTemplate ?? host?.headlessTemplate(),
    });
    return id;
  }

  info(detail: string, options: Omit<ToastOptions, 'severity' | 'detail'> = {}): number {
    return this.show({ ...options, severity: 'info', detail });
  }

  success(detail: string, options: Omit<ToastOptions, 'severity' | 'detail'> = {}): number {
    return this.show({ ...options, severity: 'success', detail });
  }

  warn(detail: string, options: Omit<ToastOptions, 'severity' | 'detail'> = {}): number {
    return this.show({ ...options, severity: 'warn', detail });
  }

  error(detail: string, options: Omit<ToastOptions, 'severity' | 'detail'> = {}): number {
    return this.show({ ...options, severity: 'danger', detail });
  }

  /** Removes one toast, whichever stack shows it, without emitting `closed$`. */
  dismiss(id: number): void {
    for (const stack of this.stacks.values()) {
      stack.container.dismiss(id);
    }
  }

  /** Removes every toast, or those with `key`, from every stack, without emitting `closed$`. */
  clear(key?: string): void {
    for (const stack of this.stacks.values()) {
      stack.container.clear(key);
    }
  }

  private ensureStack(
    host: ToastComponent | null,
    requestedPosition?: GlobalOverlayPosition,
  ): ToastContainerComponent {
    const existing = this.stacks.get(host);
    if (!existing) {
      const position = requestedPosition ?? DEFAULT_POSITION;
      const handle = this.overlayService.openGlobal(ToastContainerComponent, {
        position,
        hasBackdrop: false,
        closeOnEscape: false,
        closeOnOutsideClick: false,
        restoreFocus: false,
        panelClass: [],
      });
      const container = handle.componentRef.instance;
      container.onClosed = (event) => {
        this.closedSubject.next(event);
        host?.closed.emit(event);
      };
      this.stacks.set(host, {
        container,
        overlayRef: handle.overlayRef,
        position,
        close: () => handle.close(),
      });
      return container;
    }
    if (requestedPosition && requestedPosition !== existing.position) {
      existing.position = requestedPosition;
      this.overlayService.repositionGlobal(existing.overlayRef, requestedPosition);
    }
    return existing.container;
  }
}

interface ToastStack {
  container: ToastContainerComponent;
  overlayRef: OverlayRef;
  position: GlobalOverlayPosition;
  close: () => void;
}
