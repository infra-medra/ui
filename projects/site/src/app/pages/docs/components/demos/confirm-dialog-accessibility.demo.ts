import { Component, inject } from '@angular/core';
import { ButtonDirective, ConfirmDialogService } from '@medra.dev/ui';

@Component({
  selector: 'app-confirm-dialog-accessibility-demo',
  imports: [ButtonDirective],
  templateUrl: './confirm-dialog-accessibility.demo.html',
})
export class ConfirmDialogAccessibilityDemo {
  private readonly confirmDialog = inject(ConfirmDialogService);

  protected confirmRemove(): void {
    this.confirmDialog.confirm({
      header: 'Remove member',
      message: 'Alex will lose access to this project.',
      icon: 'fa-solid fa-user-minus',
      severity: 'danger',
      acceptLabel: 'Remove',
      rejectLabel: 'Keep',
    });
  }
}
