import { Component, TemplateRef, inject, signal, viewChild } from '@angular/core';
import { ButtonDirective, type ConfirmPopupData, ConfirmPopupService } from '@medra.dev/ui';

@Component({
  selector: 'app-confirm-popup-headless-demo',
  imports: [ButtonDirective],
  templateUrl: './confirm-popup-headless.demo.html',
})
export class ConfirmPopupHeadlessDemo {
  private readonly confirmPopup = inject(ConfirmPopupService);
  private readonly headlessTpl =
    viewChild.required<
      TemplateRef<{ $implicit: ConfirmPopupData; onAccept: () => void; onReject: () => void }>
    >('headlessTpl');
  protected readonly result = signal('Result: none yet');

  protected confirmArchive(trigger: HTMLElement): void {
    this.confirmPopup
      .confirm(trigger, {
        message: '3 conversations will leave your inbox.',
        headlessTemplate: this.headlessTpl(),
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
