import { Component, DestroyRef, afterNextRender, inject, signal } from '@angular/core';
import { ButtonDirective, ProgressSpinnerComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-progress-spinner-dynamic-demo',
  imports: [ButtonDirective, ProgressSpinnerComponent],
  templateUrl: './progress-spinner-dynamic.demo.html',
})
export class ProgressSpinnerDynamicDemo {
  protected readonly value = signal(0);
  private timer: ReturnType<typeof setInterval> | undefined;

  constructor() {
    afterNextRender(() => this.start());
    inject(DestroyRef).onDestroy(() => this.stop());
  }

  protected restart(): void {
    this.value.set(0);
    this.start();
  }

  private start(): void {
    this.stop();
    this.timer = setInterval(() => {
      const next = Math.min(100, this.value() + 10);
      this.value.set(next);
      if (next === 100) {
        this.stop();
      }
    }, 300);
  }

  private stop(): void {
    clearInterval(this.timer);
    this.timer = undefined;
  }
}
