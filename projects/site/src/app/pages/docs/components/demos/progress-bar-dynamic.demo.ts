import { Component, DestroyRef, afterNextRender, inject, signal } from '@angular/core';
import { ButtonDirective, ProgressBarComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-progress-bar-dynamic-demo',
  imports: [ButtonDirective, ProgressBarComponent],
  templateUrl: './progress-bar-dynamic.demo.html',
})
export class ProgressBarDynamicDemo {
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
      const next = Math.min(100, this.value() + Math.floor(Math.random() * 10) + 5);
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
