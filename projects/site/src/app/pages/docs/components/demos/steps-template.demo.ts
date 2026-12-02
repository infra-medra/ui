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
    { icon: 'envelope', caption: 'Sign in' },
    { icon: 'creditCard', caption: 'How to pay' },
    { icon: 'check', caption: 'Place the order' },
  ];
}
