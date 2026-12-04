import { Component, TemplateRef, inject, viewChild } from '@angular/core';
import {
  ButtonDirective,
  type ConfirmPopupData,
  ConfirmPopupService,
  IconComponent,
} from '@medra.dev/ui';

@Component({
  selector: 'app-confirm-popup-template-demo',
  imports: [ButtonDirective, IconComponent],
  templateUrl: './confirm-popup-template.demo.html',
})
export class ConfirmPopupTemplateDemo {
  private readonly confirmPopup = inject(ConfirmPopupService);
  private readonly contentTpl =
    viewChild.required<TemplateRef<{ $implicit: ConfirmPopupData }>>('contentTpl');

  protected confirmPublish(trigger: HTMLElement): void {
    this.confirmPopup.confirm(trigger, {
      message: 'Publish "Release notes 4.2"?',
      contentTemplate: this.contentTpl(),
      acceptLabel: 'Publish',
      rejectLabel: 'Not yet',
      acceptIcon: 'fa-solid fa-check',
      rejectIcon: 'fa-solid fa-xmark',
    });
  }
}
