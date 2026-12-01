import { Component, inject } from '@angular/core';
import { ButtonDirective, ConfirmPopupService } from '@medra.dev/ui';

@Component({
  selector: 'app-confirm-popup-accessibility-demo',
  imports: [ButtonDirective],
  templateUrl: './confirm-popup-accessibility.demo.html',
})
export class ConfirmPopupAccessibilityDemo {
  private readonly confirmPopup = inject(ConfirmPopupService);

  protected confirmRemove(trigger: HTMLElement): void {
    this.confirmPopup.confirm(trigger, {
      message: 'Alex will lose access to this project.',
      severity: 'danger',
      acceptLabel: 'Remove',
      rejectLabel: 'Keep',
    });
  }
}
