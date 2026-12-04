import { Component, inject } from '@angular/core';
import { ButtonDirective, ToastComponent, ToastService } from '@medra.dev/ui';

@Component({
  selector: 'app-toast-accessibility-demo',
  imports: [ButtonDirective, ToastComponent],
  templateUrl: './toast-accessibility.demo.html',
})
export class ToastAccessibilityDemo {
  private readonly toastService = inject(ToastService);

  protected polite(): void {
    this.toastService.success('Draft saved.', { key: 'accessibility' });
  }

  protected assertive(): void {
    this.toastService.error('Payment failed. Check your card details.', {
      key: 'accessibility',
      sticky: true,
    });
  }
}
