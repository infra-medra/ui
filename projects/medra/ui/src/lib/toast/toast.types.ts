import { TemplateRef } from '@angular/core';
import { GlobalOverlayPosition } from '../overlay/overlay.service';
import { MessageSeverity } from '../message/message.styles';

export interface ToastOptions {
  /** Exact channel key targeting a declarative `<med-toast key="...">` host (`M-04`). */
  key?: string;
  severity?: MessageSeverity;
  summary?: string;
  detail?: string;
  /**
   * Auto-dismiss after this many ms. `0` means sticky (no auto-dismiss). Default: the host's `life`,
   * else `3000`. The timer pauses while the pointer is over the toast or focus is inside it, and
   * restarts with the full `life` once both have left.
   */
  life?: number;
  /** When `true`, keeps the toast open until explicitly dismissed (`life = 0`). Default: `false`. */
  sticky?: boolean;
  /**
   * When `true`, the toast is not shown if its stack already shows a message with the same `key`,
   * `severity`, `summary` and `detail`. Only visible messages count: once the earlier toast is
   * gone, the same message can be shown again. Falls back to the host's `preventDuplicates`.
   * Default: `false`.
   */
  preventDuplicates?: boolean;
  /** Icon name shown instead of the severity's default icon. */
  icon?: string;
  /** Class added to the element that wraps this toast, for both the message chrome and headless content. */
  styleClass?: string;
  /** Any value to carry on the `ToastMessage`, for use in `messageTemplate` or `headlessTemplate`. */
  data?: unknown;
  /** Default: `true`. */
  closable?: boolean;
  /** Default: `'Close'` — see roadmap/decisoes-produto.md, Phase 2, "i18n support". */
  closeLabel?: string;
  /**
   * Which corner or edge the toast's stack is anchored to. Default: the host's `position`, else
   * `'top-right'`. Applies to the whole stack, not just this message: each `<med-toast>` host has
   * its own stack, and calls made with no host registered share one stack. The first call to a
   * stack picks its position; a later call with a different `position` moves that stack there
   * (see `OverlayService.repositionGlobal`) rather than opening a second one.
   */
  position?: GlobalOverlayPosition;
  /**
   * Replaces this toast's summary/detail text with rich content, keeping
   * the surrounding `<med-message>` chrome (icon, severity color, close
   * button). Grab a `TemplateRef` from your own component and pass it here
   * — same imperative-service pattern `ConfirmDialogService.confirm()`'s
   * `messageTemplate` uses. Context: `{ $implicit: message }` (this
   * toast's resolved `ToastMessage`) and `onClose`, which closes this toast the
   * way its close button would. Ignored when `headlessTemplate` is set.
   */
  messageTemplate?: TemplateRef<ToastMessageContext>;
  /**
   * Replaces this toast's entire rendered output — no `<med-message>` chrome at all, not even the
   * close button — with fully custom content. Context: `{ $implicit: message, onClose }` — call
   * `onClose()` to dismiss this toast the same way its close button would.
   */
  headlessTemplate?: TemplateRef<ToastMessageContext>;
}

/** Context of `messageTemplate` and `headlessTemplate`. */
export interface ToastMessageContext {
  $implicit: ToastMessage;
  /** Closes this toast the way its close button would, emitting a `'close'` event. */
  onClose: () => void;
}

/**
 * Emitted by `ToastService.closed$` and the `<med-toast>` host's `(closed)` when a user closes a
 * toast (`'close'`: its close button or a template's `onClose`) or its `life` runs out (`'life'`).
 * `dismiss()` and `clear()` emit nothing.
 */
export interface ToastCloseEvent {
  message: ToastMessage;
  reason: 'close' | 'life';
}

export interface ToastMessage extends Required<
  Pick<ToastOptions, 'severity' | 'life' | 'closable' | 'closeLabel'>
> {
  id: number;
  key?: string;
  sticky?: boolean;
  summary?: string;
  detail?: string;
  icon?: string;
  styleClass?: string;
  data?: unknown;
  messageTemplate?: TemplateRef<ToastMessageContext>;
  headlessTemplate?: TemplateRef<ToastMessageContext>;
}
