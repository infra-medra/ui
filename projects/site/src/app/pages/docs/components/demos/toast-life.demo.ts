import { Component, inject, signal } from '@angular/core';
import { ButtonDirective, ToastComponent, ToastService, type ToastCloseEvent } from '@medra.dev/ui';

@Component({
  selector: 'app-toast-life-demo',
  imports: [ButtonDirective, ToastComponent],
  templateUrl: './toast-life.demo.html',
})
export class ToastLifeDemo {
  private readonly toastService = inject(ToastService);

  protected readonly lastClosed = signal('Nothing closed yet.');

  protected showSticky(): void {
    this.toastService.show({
      key: 'life',
      severity: 'warn',
      summary: 'Pinned',
      detail: 'Stays until closed.',
      sticky: true,
    });
  }

  protected showTimed(): void {
    this.toastService.show({
      key: 'life',
      severity: 'info',
      summary: 'Timed',
      detail: 'Gone in two seconds.',
      life: 2000,
    });
  }

  protected onClosed(event: ToastCloseEvent): void {
    this.lastClosed.set(`Closed "${event.message.summary}" (${event.reason}).`);
  }
}
