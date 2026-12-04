import { Component, signal } from '@angular/core';
import { IconComponent, StepsComponent, type StepItem } from '@medra.dev/ui';

@Component({
  selector: 'app-steps-template-demo',
  imports: [IconComponent, StepsComponent],
  templateUrl: './steps-template.demo.html',
})
export class StepsTemplateDemo {
  protected readonly activeIndex = signal(1);

  protected readonly items: StepItem[] = [
    { label: 'Account' },
    { label: 'Payment' },
    { label: 'Confirm' },
  ];

  /** Icon and caption shown in each step, in step order. */
  protected readonly details = [
    { icon: 'fa-solid fa-envelope', caption: 'Sign in' },
    { icon: 'fa-regular fa-credit-card', caption: 'How to pay' },
    { icon: 'fa-solid fa-check', caption: 'Place the order' },
  ];
}
