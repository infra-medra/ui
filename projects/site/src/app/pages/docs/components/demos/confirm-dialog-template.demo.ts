import { Component, TemplateRef, inject, viewChild } from '@angular/core';
import { ButtonDirective, type ConfirmDialogData, ConfirmDialogService } from '@medra.dev/ui';

@Component({
  selector: 'app-confirm-dialog-template-demo',
  imports: [ButtonDirective],
  templateUrl: './confirm-dialog-template.demo.html',
})
export class ConfirmDialogTemplateDemo {
  private readonly confirmDialog = inject(ConfirmDialogService);
  private readonly messageTpl =
    viewChild.required<TemplateRef<{ $implicit: ConfirmDialogData }>>('messageTpl');

  protected confirmPublish(): void {
    this.confirmDialog.confirm({
      header: 'Publish v2.4.0',
      message: 'Publish to all customers',
      icon: 'rocket-launch',
      messageTemplate: this.messageTpl(),
      acceptLabel: 'Publish',
      acceptIcon: 'check',
      rejectLabel: 'Not yet',
      rejectIcon: 'x-mark',
    });
  }
}
