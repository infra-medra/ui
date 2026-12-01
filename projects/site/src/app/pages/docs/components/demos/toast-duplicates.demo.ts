import { Component, inject } from '@angular/core';
import { ButtonDirective, ToastComponent, ToastService } from '@medra.dev/ui';

@Component({
  selector: 'app-toast-duplicates-demo',
  imports: [ButtonDirective, ToastComponent],
  templateUrl: './toast-duplicates.demo.html',
})
export class ToastDuplicatesDemo {
  private readonly toastService = inject(ToastService);

  protected show(): void {
    this.toastService.show({
      key: 'duplicates',
      severity: 'info',
      summary: 'Inbox',
      detail: 'New comment on your post.',
    });
  }
}
