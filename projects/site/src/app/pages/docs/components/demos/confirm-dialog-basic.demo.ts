import { Component, inject, signal } from '@angular/core';
import { ButtonDirective, ConfirmDialogService } from '@medra.dev/ui';

@Component({
  selector: 'app-confirm-dialog-basic-demo',
  imports: [ButtonDirective],
  templateUrl: './confirm-dialog-basic.demo.html',
})
export class ConfirmDialogBasicDemo {
  private readonly confirmDialog = inject(ConfirmDialogService);
  protected readonly result = signal('Result: none');

  protected confirmDelete(): void {
    this.confirmDialog
      .confirm({
        header: 'Delete file',
        message: 'Delete "quarterly-report.pdf"? You can restore it from the trash for 30 days.',
        severity: 'danger',
        acceptLabel: 'Delete',
        rejectLabel: 'Cancel',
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
