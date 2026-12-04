import { Component, inject } from '@angular/core';
import { ButtonDirective, ConfirmPopupComponent, ConfirmPopupService } from '@medra.dev/ui';

@Component({
  selector: 'app-confirm-popup-declarative-demo',
  imports: [ButtonDirective, ConfirmPopupComponent],
  templateUrl: './confirm-popup-declarative.demo.html',
})
export class ConfirmPopupDeclarativeDemo {
  private readonly confirmPopup = inject(ConfirmPopupService);

  protected confirmDiscard(trigger: HTMLElement): void {
    this.confirmPopup.confirm(trigger, { key: 'discard-comment', message: 'Jordan' });
  }
}
