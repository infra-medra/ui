import { Component, inject } from '@angular/core';
import { ButtonDirective, ConfirmDialogService, type GlobalOverlayPosition } from '@medra.dev/ui';

@Component({
  selector: 'app-confirm-dialog-position-demo',
  imports: [ButtonDirective],
  templateUrl: './confirm-dialog-position.demo.html',
})
export class ConfirmDialogPositionDemo {
  private readonly confirmDialog = inject(ConfirmDialogService);
  protected readonly positions: { label: string; value: GlobalOverlayPosition }[] = [
    { label: 'Top left', value: 'top-left' },
    { label: 'Top', value: 'top' },
    { label: 'Top right', value: 'top-right' },
    { label: 'Bottom left', value: 'bottom-left' },
    { label: 'Bottom', value: 'bottom' },
    { label: 'Bottom right', value: 'bottom-right' },
  ];

  protected open(position: GlobalOverlayPosition): void {
    this.confirmDialog.confirm({
      header: 'Sync settings',
      message: 'Copy these settings to your other devices?',
      position,
    });
  }
}
