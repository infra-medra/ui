import { Component, inject, signal } from '@angular/core';
import { ButtonDirective, ConfirmDialogService } from '@medra.dev/ui';

@Component({
  selector: 'app-confirm-dialog-behavior-demo',
  imports: [ButtonDirective],
  templateUrl: './confirm-dialog-behavior.demo.html',
})
export class ConfirmDialogBehaviorDemo {
  private readonly confirmDialog = inject(ConfirmDialogService);
  protected readonly result = signal('Result: none');

  protected confirmClose(): void {
    this.confirmDialog
      .confirm({
        header: 'Unsaved changes',
        message: 'You have unsaved changes. Discard them and close the editor?',
        severity: 'warn',
        acceptLabel: 'Discard',
        rejectLabel: 'Keep editing',
        closable: false,
        closeOnEscape: false,
        dismissableMask: false,
        breakpoints: { '640px': '90vw' },
      })
      .closed$.subscribe((accepted) => {
        this.result.set(
          accepted === undefined
            ? 'Result: dismissed'
            : accepted
              ? 'Result: accepted'
              : 'Result: rejected',
        );
      });
  }
}
