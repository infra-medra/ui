import { TemplateRef } from '@angular/core';
import { MessageSeverity } from '../message/message.styles';
import { ButtonSeverity } from '../button/button.styles';

export interface ConfirmPopupOptions {
  /** Routes the call to the `<med-confirm-popup>` host with the same `key`, whose inputs become defaults. Matched exactly. */
  key?: string;
  message: string;
  /** Drives the icon (via `MESSAGE_SEVERITY_ICON`, same map Message/Toast/ConfirmDialog use) and, unless `acceptSeverity` is set, the accept button's color too. Default: `'info'`. */
  severity?: MessageSeverity;
  /** Overrides the icon name `severity` would otherwise pick. */
  icon?: string;
  /**
   * Replaces the icon and message with rich content, keeping the built-in Accept/Reject buttons.
   * Context: `{ $implicit: data }` (the resolved `ConfirmPopupData`). The wrapper around it
   * describes the popup (`aria-describedby`). Ignored when `headlessTemplate` is set.
   */
  contentTemplate?: TemplateRef<{ $implicit: ConfirmPopupData }>;
  /**
   * Replaces the popup's entire body (icon, message and buttons). Context:
   * `{ $implicit: data, onAccept, onReject }`; call `onAccept()`/`onReject()` to resolve the popup
   * the way the built-in buttons would, since `confirm()` returns a handle instead of taking
   * callbacks. A headless popup has no built-in message, so it gets no `aria-describedby`.
   */
  headlessTemplate?: TemplateRef<{ $implicit: ConfirmPopupData; onAccept: () => void; onReject: () => void }>;
  /** Default: `'Yes'` — see roadmap/decisoes-produto.md, Phase 2, "i18n support". */
  acceptLabel?: string;
  /** Default: `'No'`. */
  rejectLabel?: string;
  /** Icon name rendered inside the accept button, before its label. */
  acceptIcon?: string;
  /** Icon name rendered inside the reject button, before its label. */
  rejectIcon?: string;
  /** Default: `severity === 'danger' ? 'danger' : 'primary'` — same default ConfirmDialog uses. */
  acceptSeverity?: ButtonSeverity;
  /** Default: `'secondary'`. */
  rejectSeverity?: ButtonSeverity;
  /** Hides the accept button entirely. Default: `true`. */
  acceptVisible?: boolean;
  /** Hides the reject button entirely. Default: `true`. */
  rejectVisible?: boolean;
  /**
   * Which control receives initial focus: a button, or `'none'` for the popup itself. Default:
   * `'reject'`, so pressing Enter right after the popup opens dismisses instead of confirming.
   * Falls back to the visible button when the requested one is hidden.
   */
  defaultFocus?: 'accept' | 'reject' | 'none';
  /** Closes the popup (resolving `undefined`) on Escape. Default: `true`. */
  closeOnEscape?: boolean;
}

/** Internal: what `ConfirmPopupContentComponent` receives via its `data` input. */
export interface ConfirmPopupData {
  message: string;
  iconName: string;
  iconClass: string;
  acceptLabel: string;
  rejectLabel: string;
  acceptIcon?: string;
  rejectIcon?: string;
  acceptSeverity: ButtonSeverity;
  rejectSeverity: ButtonSeverity;
  acceptVisible: boolean;
  rejectVisible: boolean;
  defaultFocus: 'accept' | 'reject' | 'none';
  /** Id of the popup element, referenced by the trigger's `aria-controls`. */
  popupId: string;
  /** Id of the element that holds the message, referenced by the popup's `aria-describedby`. */
  messageId: string;
  contentTemplate?: TemplateRef<{ $implicit: ConfirmPopupData }>;
  headlessTemplate?: TemplateRef<{ $implicit: ConfirmPopupData; onAccept: () => void; onReject: () => void }>;
}
