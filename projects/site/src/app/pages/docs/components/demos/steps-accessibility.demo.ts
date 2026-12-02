import { Component, signal } from '@angular/core';
import { StepsComponent, type StepItem } from '@medra.dev/ui';

@Component({
  selector: 'app-steps-accessibility-demo',
  imports: [StepsComponent],
  templateUrl: './steps-accessibility.demo.html',
})
export class StepsAccessibilityDemo {
  protected readonly activeIndex = signal(0);

  protected readonly items: StepItem[] = [
    { label: 'Cart' },
    { label: 'Shipping' },
    { label: 'Payment' },
    { label: 'Confirm' },
  ];
}
