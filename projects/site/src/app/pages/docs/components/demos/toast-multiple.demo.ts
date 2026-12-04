import { Component, inject } from '@angular/core';
import { ButtonDirective, ToastComponent, ToastService } from '@medra.dev/ui';

@Component({
  selector: 'app-toast-multiple-demo',
  imports: [ButtonDirective, ToastComponent],
  templateUrl: './toast-multiple.demo.html',
})
export class ToastMultipleDemo {
  private readonly toastService = inject(ToastService);

  protected show(): void {
    this.toastService.addAll([
      { key: 'multiple', severity: 'info', summary: 'Step 1 of 3', detail: 'Upload received.' },
      { key: 'multiple', severity: 'info', summary: 'Step 2 of 3', detail: 'Files scanned.' },
      {
        key: 'multiple',
        severity: 'success',
        summary: 'Step 3 of 3',
        detail: 'Ready to share.',
        icon: 'fa-solid fa-star',
      },
    ]);
  }
}
