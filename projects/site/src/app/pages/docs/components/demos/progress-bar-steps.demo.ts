import { Component, computed, signal } from '@angular/core';
import { ButtonDirective, ProgressBarComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-progress-bar-steps-demo',
  imports: [ButtonDirective, ProgressBarComponent],
  templateUrl: './progress-bar-steps.demo.html',
})
export class ProgressBarStepsDemo {
  protected readonly total = 4;
  protected readonly step = signal(1);
  protected readonly value = computed(() => (this.step() / this.total) * 100);

  protected next(): void {
    this.step.update((s) => Math.min(this.total, s + 1));
  }

  protected back(): void {
    this.step.update((s) => Math.max(1, s - 1));
  }
}
