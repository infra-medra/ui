import { Component, inject } from '@angular/core';
import { ButtonDirective, ConfirmPopupService } from '@medra.dev/ui';

@Component({
  selector: 'app-confirm-popup-behavior-demo',
  imports: [ButtonDirective],
  templateUrl: './confirm-popup-behavior.demo.html',
})
export class ConfirmPopupBehaviorDemo {
  private readonly confirmPopup = inject(ConfirmPopupService);

  protected confirmClose(trigger: HTMLElement): void {
    this.confirmPopup.confirm(trigger, {
      message: 'You have unsaved changes. Close the editor anyway?',
      severity: 'warn',
      acceptLabel: 'Close',
      rejectLabel: 'Keep editing',
      closeOnEscape: false,
    });
  }
}
