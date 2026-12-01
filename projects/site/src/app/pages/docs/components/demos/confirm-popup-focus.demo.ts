import { Component, inject } from '@angular/core';
import { ButtonDirective, ConfirmPopupService } from '@medra.dev/ui';

@Component({
  selector: 'app-confirm-popup-focus-demo',
  imports: [ButtonDirective],
  templateUrl: './confirm-popup-focus.demo.html',
})
export class ConfirmPopupFocusDemo {
  private readonly confirmPopup = inject(ConfirmPopupService);

  protected notify(trigger: HTMLElement): void {
    this.confirmPopup.confirm(trigger, {
      message: 'Your export has started. We will email you a link when it is ready.',
      rejectVisible: false,
      acceptLabel: 'Got it',
      defaultFocus: 'accept',
    });
  }
}
