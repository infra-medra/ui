import { Component, inject } from '@angular/core';
import { ButtonDirective, ToastComponent, ToastService } from '@medra.dev/ui';

@Component({
  selector: 'app-toast-template-demo',
  imports: [ButtonDirective, ToastComponent],
  templateUrl: './toast-template.demo.html',
})
export class ToastTemplateDemo {
  private readonly toastService = inject(ToastService);

  protected show(): void {
    this.toastService.show({ key: 'template', severity: 'info', data: { count: 3 }, sticky: true });
  }
}
