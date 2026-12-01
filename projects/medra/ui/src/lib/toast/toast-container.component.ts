import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { MessageComponent } from '../message/message.component';
import { ToastCloseEvent, ToastMessage } from './toast.types';

/**
 * Internal: one toast stack. `ToastService` creates one lazily through `OverlayService` for each
 * `<med-toast>` host, plus one shared stack for calls made with no host registered. Not part of
 * the public API.
 *
 * Each toast sits in a wrapper `div` that carries its `styleClass` and the pointer and focus
 * listeners: while the pointer is over the toast or focus is inside it, its `life` timer is
 * paused, and once both have left the timer restarts with the full `life`.
 *
 * **`message.messageTemplate`/`message.headlessTemplate`** — see `ToastService`'s own doc.
 * `headless` skips `<med-message>` entirely (no chrome, no close button — the projected template
 * supplies its own, wired to `onClose`); `message` renders inside `<med-message>` as usual (icon,
 * severity color, close button all still apply) but replaces the summary/detail paragraphs with
 * the projected content, which also gets `onClose`.
 *
 * `close(id, reason)` is the user and timer path and reports the closing through `onClosed`;
 * `dismiss(id)` and `clear()` are the programmatic path and report nothing.
 */
@Component({
  selector: 'med-toast-container',
  standalone: true,
  imports: [MessageComponent, NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  // No `fixed` here: the CDK overlay pane this hosts inside is already
  // positioned fixed at the viewport corner by OverlayService. Adding a
  // second `position: fixed` on this element re-establishes positioning
  // relative to the viewport from scratch with no coordinates set, which
  // pushed the whole toast stack off-screen to the right.
  host: {
    class: 'pointer-events-none flex w-full max-w-sm flex-col gap-2 p-4 sm:w-auto',
    role: 'region',
    'aria-live': 'polite',
  },
  template: `
    @for (message of messages(); track message.id) {
      <div
        [class]="'pointer-events-auto ' + (message.styleClass ?? '')"
        (mouseenter)="setPaused(message.id, 'hovered', true)"
        (mouseleave)="setPaused(message.id, 'hovered', false)"
        (focusin)="setPaused(message.id, 'focused', true)"
        (focusout)="onFocusOut(message.id, $event)"
      >
        @if (message.headlessTemplate; as tpl) {
          <ng-container
            [ngTemplateOutlet]="tpl"
            [ngTemplateOutletContext]="{ $implicit: message, onClose: closeCallback(message.id) }"
          />
        } @else {
          <med-message
            class="shadow-overlay-sm"
            [severity]="message.severity"
            [icon]="message.icon ?? null"
            [closable]="message.closable"
            [closeLabel]="message.closeLabel"
            (closed)="close(message.id, 'close')"
          >
            @if (message.messageTemplate; as tpl) {
              <ng-container
                [ngTemplateOutlet]="tpl"
                [ngTemplateOutletContext]="{
                  $implicit: message,
                  onClose: closeCallback(message.id),
                }"
              />
            } @else {
              @if (message.summary) {
                <p class="font-semibold">{{ message.summary }}</p>
              }
              @if (message.detail) {
                <p>{{ message.detail }}</p>
              }
            }
          </med-message>
        }
      </div>
    }
  `,
})
export class ToastContainerComponent {
  private readonly messagesSignal = signal<ToastMessage[]>([]);
  protected readonly messages = this.messagesSignal.asReadonly();
  private readonly timers = new Map<number, ReturnType<typeof setTimeout>>();
  private readonly pauses = new Map<number, { hovered: boolean; focused: boolean }>();

  /** Set by `ToastService`: called when a user closes a toast or its `life` runs out. */
  onClosed: (event: ToastCloseEvent) => void = () => undefined;

  /** Whether this stack shows no toast. */
  isEmpty(): boolean {
    return this.messagesSignal().length === 0;
  }

  push(message: ToastMessage): void {
    this.messagesSignal.update((list) => [...list, message]);
    this.startTimer(message);
  }

  /** Bound `close(id, 'close')` closure for a template's `onClose` context. */
  protected closeCallback(id: number): () => void {
    return () => this.close(id, 'close');
  }

  /** Removes a toast closed by the user or its timer, and reports it through `onClosed`. */
  close(id: number, reason: ToastCloseEvent['reason']): void {
    const message = this.messagesSignal().find((m) => m.id === id);
    if (!message) {
      return;
    }
    this.dismiss(id);
    this.onClosed({ message, reason });
  }

  /** Removes a toast without reporting it. */
  dismiss(id: number): void {
    this.stopTimer(id);
    this.pauses.delete(id);
    this.messagesSignal.update((list) => list.filter((m) => m.id !== id));
  }

  hasDuplicate(candidate: Pick<ToastMessage, 'key' | 'severity' | 'summary' | 'detail'>): boolean {
    return this.messagesSignal().some(
      (m) =>
        m.key === candidate.key &&
        m.severity === candidate.severity &&
        m.summary === candidate.summary &&
        m.detail === candidate.detail,
    );
  }

  clear(key?: string): void {
    for (const msg of this.messagesSignal()) {
      if (key === undefined || msg.key === key) {
        this.stopTimer(msg.id);
        this.pauses.delete(msg.id);
      }
    }
    this.messagesSignal.update((list) =>
      key === undefined ? [] : list.filter((m) => m.key !== key),
    );
  }

  protected setPaused(id: number, flag: 'hovered' | 'focused', value: boolean): void {
    const message = this.messagesSignal().find((m) => m.id === id);
    if (!message || message.life <= 0) {
      return;
    }
    const state = this.pauses.get(id) ?? { hovered: false, focused: false };
    const wasPaused = state.hovered || state.focused;
    state[flag] = value;
    this.pauses.set(id, state);
    const isPaused = state.hovered || state.focused;

    if (isPaused && !wasPaused) {
      this.stopTimer(id);
    } else if (!isPaused && wasPaused) {
      this.startTimer(message);
    }
  }

  /** Focus moving between elements inside the same toast keeps it paused. */
  protected onFocusOut(id: number, event: FocusEvent): void {
    const wrapper = event.currentTarget as HTMLElement | null;
    const next = event.relatedTarget as Node | null;
    if (wrapper && next && wrapper.contains(next)) {
      return;
    }
    this.setPaused(id, 'focused', false);
  }

  private startTimer(message: ToastMessage): void {
    if (message.life > 0) {
      this.stopTimer(message.id);
      this.timers.set(
        message.id,
        setTimeout(() => this.close(message.id, 'life'), message.life),
      );
    }
  }

  private stopTimer(id: number): void {
    const timer = this.timers.get(id);
    if (timer !== undefined) {
      clearTimeout(timer);
      this.timers.delete(id);
    }
  }
}
