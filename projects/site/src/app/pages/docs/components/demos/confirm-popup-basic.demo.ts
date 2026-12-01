import { Component, inject, signal } from '@angular/core';
import { ButtonDirective, ConfirmPopupService } from '@medra.dev/ui';

@Component({
  selector: 'app-confirm-popup-basic-demo',
  imports: [ButtonDirective],
  templateUrl: './confirm-popup-basic.demo.html',
})
export class ConfirmPopupBasicDemo {
  private readonly confirmPopup = inject(ConfirmPopupService);
  protected readonly result = signal('Result: none yet');

  protected confirmDelete(trigger: HTMLElement): void {
    this.confirmPopup
      .confirm(trigger, {
        message: 'Delete this row? This cannot be undone.',
        severity: 'danger',
        acceptLabel: 'Delete',
        rejectLabel: 'Cancel',
      })
      ?.closed$.subscribe((accepted) => {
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
