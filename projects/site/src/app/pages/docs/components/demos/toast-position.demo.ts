import { Component, inject } from '@angular/core';
import { ButtonDirective, ToastComponent, ToastService } from '@medra.dev/ui';

@Component({
  selector: 'app-toast-position-demo',
  imports: [ButtonDirective, ToastComponent],
  templateUrl: './toast-position.demo.html',
})
export class ToastPositionDemo {
  private readonly toastService = inject(ToastService);

  protected show(key: 'top-left' | 'bottom-right', label: string): void {
    this.toastService.show({ key, severity: 'info', detail: `Shown at ${label}.` });
  }
}
