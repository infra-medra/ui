import { Component, inject } from '@angular/core';
import { ButtonDirective, ToastComponent, ToastService, type MessageSeverity } from '@medra.dev/ui';

@Component({
  selector: 'app-toast-severity-demo',
  imports: [ButtonDirective, ToastComponent],
  templateUrl: './toast-severity.demo.html',
})
export class ToastSeverityDemo {
  private readonly toastService = inject(ToastService);

  protected readonly severities: { label: string; value: MessageSeverity }[] = [
    { label: 'Info', value: 'info' },
    { label: 'Success', value: 'success' },
    { label: 'Warn', value: 'warn' },
    { label: 'Danger', value: 'danger' },
    { label: 'Secondary', value: 'secondary' },
    { label: 'Contrast', value: 'contrast' },
  ];

  protected show(label: string, severity: MessageSeverity): void {
    this.toastService.show({
      key: 'severity',
      severity,
      summary: label,
      detail: `Severity: ${severity}`,
    });
  }
}
