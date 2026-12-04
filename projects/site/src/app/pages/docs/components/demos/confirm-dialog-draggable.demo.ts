import { Component, inject } from '@angular/core';
import { ButtonDirective, ConfirmDialogService } from '@medra.dev/ui';

@Component({
  selector: 'app-confirm-dialog-draggable-demo',
  imports: [ButtonDirective],
  templateUrl: './confirm-dialog-draggable.demo.html',
})
export class ConfirmDialogDraggableDemo {
  private readonly confirmDialog = inject(ConfirmDialogService);

  protected confirmRestart(): void {
    this.confirmDialog.confirm({
      header: 'Restart service',
      message: 'This disconnects every active session for about 30 seconds.',
      draggable: true,
      acceptLabel: 'Restart',
      rejectLabel: 'Cancel',
    });
  }
}
