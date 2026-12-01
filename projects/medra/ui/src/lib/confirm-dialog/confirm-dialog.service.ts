import { Injectable, inject } from '@angular/core';
import { DialogRef } from '../dialog/dialog.tokens';
import { DialogService } from '../dialog/dialog.service';
import { MESSAGE_SEVERITY_ICON, MESSAGE_SEVERITY_ICON_CLASS } from '../message/message.styles';
import type { ConfirmDialogComponent } from './confirm-dialog.component';
import { ConfirmDialogOptions } from './confirm-dialog.types';
import { ConfirmDialogContentComponent } from './confirm-dialog-content.component';

let nextMessageId = 0;

/**
 * Opens a built-in Accept/Reject confirmation on top of `DialogService`.
 *
 * `closed$` resolves `true` on Accept, `false` on Reject, and `undefined` when the dialog is
 * dismissed (Escape, backdrop click or the header close button).
 *
 * Each option resolves as the call's own value, then the matching declarative
 * `<med-confirm-dialog>` host's input (exact `key` match), then the default. `closeOnEscape`,
 * `dismissableMask`, `modal`, `breakpoints`, `position` and `draggable` are forwarded to
 * `DialogService.open()`.
 *
 * The dialog opens with `role="alertdialog"`, named by its header and described by its message
 * (plain or `messageTemplate`) through `aria-describedby`. A `headlessTemplate` replaces the
 * whole body, including the message, so a headless confirmation has no description.
 *
 * Templates are passed as `TemplateRef`s because each call opens its own dialog instance: grab one
 * from your component (`viewChild()`) or declare it inside a `<med-confirm-dialog>` host.
 */
@Injectable({ providedIn: 'root' })
export class ConfirmDialogService {
  private readonly dialogService = inject(DialogService);
  private readonly hosts = new Set<ConfirmDialogComponent>();

  /** @internal */
  registerHost(host: ConfirmDialogComponent): void {
    this.hosts.add(host);
  }

  /** @internal */
  unregisterHost(host: ConfirmDialogComponent): void {
    this.hosts.delete(host);
  }

  private findHost(key?: string): ConfirmDialogComponent | undefined {
    for (const host of this.hosts) {
      if (host.key() === key) {
        return host;
      }
    }
    return undefined;
  }

  confirm(options: ConfirmDialogOptions): DialogRef<boolean> {
    const host = this.findHost(options.key);
    const severity = options.severity ?? host?.severity() ?? 'info';
    const acceptSeverity = options.acceptSeverity ?? host?.acceptSeverity() ?? (severity === 'danger' ? 'danger' : 'primary');
    const headlessTemplate = options.headlessTemplate ?? host?.headlessTemplate();
    const messageId = `med-confirm-dialog-message-${nextMessageId++}`;

    return this.dialogService.open<ConfirmDialogContentComponent, boolean>(ConfirmDialogContentComponent, {
      header: options.header ?? host?.header(),
      closable: options.closable ?? host?.closable(),
      closeLabel: options.closeLabel ?? host?.closeLabel(),
      position: options.position ?? host?.position(),
      draggable: options.draggable ?? host?.draggable(),
      closeOnEscape: options.closeOnEscape ?? host?.closeOnEscape(),
      dismissableMask: options.dismissableMask ?? host?.dismissableMask(),
      modal: options.modal ?? host?.modal(),
      breakpoints: options.breakpoints ?? host?.breakpoints(),
      role: 'alertdialog',
      ariaDescribedBy: headlessTemplate ? undefined : messageId,
      data: {
        message: options.message ?? host?.message() ?? '',
        iconName: options.icon ?? host?.icon() ?? MESSAGE_SEVERITY_ICON[severity],
        iconClass: MESSAGE_SEVERITY_ICON_CLASS[severity],
        acceptLabel: options.acceptLabel ?? host?.acceptLabel() ?? 'Yes',
        rejectLabel: options.rejectLabel ?? host?.rejectLabel() ?? 'No',
        acceptSeverity,
        rejectSeverity: options.rejectSeverity ?? host?.rejectSeverity() ?? 'secondary',
        acceptVisible: options.acceptVisible ?? host?.acceptVisible() ?? true,
        rejectVisible: options.rejectVisible ?? host?.rejectVisible() ?? true,
        defaultFocus: options.defaultFocus ?? host?.defaultFocus() ?? 'reject',
        acceptIcon: options.acceptIcon ?? host?.acceptIcon(),
        rejectIcon: options.rejectIcon ?? host?.rejectIcon(),
        messageId,
        messageTemplate: options.messageTemplate ?? host?.messageTemplate() ?? host?.contentTemplate(),
        headlessTemplate,
      },
    });
  }
}
