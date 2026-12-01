import { Component, TemplateRef, inject, signal, viewChild } from '@angular/core';
import {
  ButtonDirective,
  type ConfirmDialogData,
  ConfirmDialogService,
  IconComponent,
} from '@medra.dev/ui';

@Component({
  selector: 'app-confirm-dialog-headless-demo',
  imports: [ButtonDirective, IconComponent],
  templateUrl: './confirm-dialog-headless.demo.html',
})
export class ConfirmDialogHeadlessDemo {
  private readonly confirmDialog = inject(ConfirmDialogService);
  private readonly headlessTpl =
    viewChild.required<
      TemplateRef<{ $implicit: ConfirmDialogData; onAccept: () => void; onReject: () => void }>
    >('headlessTpl');
  protected readonly result = signal('Result: none');

  protected confirmHeadless(): void {
    this.confirmDialog
      .confirm({
        header: 'Rate MedraUi',
        message: 'Enjoying MedraUi so far?',
        headlessTemplate: this.headlessTpl(),
        closable: false,
      })
      .closed$.subscribe((accepted) => {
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
