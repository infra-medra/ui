import { Component, inject } from '@angular/core';
import { ButtonDirective, IconComponent, ToastComponent, ToastService } from '@medra.dev/ui';

@Component({
  selector: 'app-toast-headless-demo',
  imports: [ButtonDirective, IconComponent, ToastComponent],
  templateUrl: './toast-headless.demo.html',
})
export class ToastHeadlessDemo {
  private readonly toastService = inject(ToastService);

  protected show(): void {
    this.toastService.show({ key: 'headless', detail: 'Uploading report.pdf', life: 4000 });
  }
}
