import { Component, inject } from '@angular/core';
import { ButtonDirective, ConfirmDialogComponent, ConfirmDialogService } from '@medra.dev/ui';

@Component({
  selector: 'app-confirm-dialog-declarative-demo',
  imports: [ButtonDirective, ConfirmDialogComponent],
  templateUrl: './confirm-dialog-declarative.demo.html',
})
export class ConfirmDialogDeclarativeDemo {
  private readonly confirmDialog = inject(ConfirmDialogService);

  protected confirmLeave(): void {
    this.confirmDialog.confirm({ key: 'leave-workspace', message: 'Design Team' });
  }
}
