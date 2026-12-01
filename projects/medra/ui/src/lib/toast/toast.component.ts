import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  OnInit,
  TemplateRef,
  booleanAttribute,
  contentChild,
  inject,
  input,
  output,
} from '@angular/core';
import { GlobalOverlayPosition } from '../overlay/overlay.service';
import { ToastService } from './toast.service';
import { ToastCloseEvent, ToastMessageContext } from './toast.types';

/**
 * Declarative Toast channel host (`TST-01`). It shows the `ToastService` messages whose `key`
 * matches its own (exact matching, `M-04`), in its own stack at its `position`, so hosts at
 * different positions show toasts at the same time. Destroying the host removes its stack.
 *
 * Its `life`, `preventDuplicates`, `#message` and `#headless` templates are the defaults for its
 * messages; a call's own options win. `(closed)` emits when a user closes one of its toasts or a
 * toast's `life` runs out, the same event as `ToastService.closed$`.
 *
 * While any host is registered, a call whose `key` matches no host is dropped (`show()` returns
 * `-1`); with no host at all, calls share a single stack.
 */
@Component({
  selector: 'med-toast',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'hidden' },
  template: '',
})
export class ToastComponent implements OnInit, OnDestroy {
  private readonly toastService = inject(ToastService);

  readonly key = input<string | undefined>(undefined);
  readonly position = input<GlobalOverlayPosition | undefined>(undefined);
  /** Suppresses a message its stack already shows; see `ToastOptions.preventDuplicates`. */
  readonly preventDuplicates = input(false, { transform: booleanAttribute });
  /** Default `life` in ms for messages that set neither `life` nor `sticky`. Default: `3000`. */
  readonly life = input<number | undefined>(undefined);

  /** Emits when a user closes one of this host's toasts or its `life` runs out. */
  readonly closed = output<ToastCloseEvent>();

  /** `<ng-template #message let-message let-onClose="onClose">`: replaces summary and detail. */
  readonly messageTemplate = contentChild<string, TemplateRef<ToastMessageContext>>('message', {
    read: TemplateRef,
  });
  /** `<ng-template #headless let-message let-onClose="onClose">`: replaces the whole toast. */
  readonly headlessTemplate = contentChild<string, TemplateRef<ToastMessageContext>>('headless', {
    read: TemplateRef,
  });

  ngOnInit(): void {
    this.toastService.registerHost(this);
  }

  ngOnDestroy(): void {
    this.toastService.unregisterHost(this);
  }
}
