import { Component, inject } from '@angular/core';
import { ButtonDirective, ToastComponent, ToastService } from '@medra.dev/ui';

@Component({
  selector: 'app-toast-basic-demo',
  imports: [ButtonDirective, ToastComponent],
  templateUrl: './toast-basic.demo.html',
})
export class ToastBasicDemo {
  private readonly toastService = inject(ToastService);

  protected show(): void {
    this.toastService.show({
      key: 'basic',
      severity: 'success',
      summary: 'Changes saved',
      detail: 'Your profile is up to date.',
    });
  }
}
