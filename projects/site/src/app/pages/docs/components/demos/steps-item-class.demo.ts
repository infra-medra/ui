import { Component, signal } from '@angular/core';
import { StepsComponent, type StepItem } from '@medra.dev/ui';

@Component({
  selector: 'app-steps-item-class-demo',
  imports: [StepsComponent],
  templateUrl: './steps-item-class.demo.html',
})
export class StepsItemClassDemo {
  protected readonly activeIndex = signal(0);

  protected readonly items: StepItem[] = [
    { label: 'Draft' },
    { label: 'Edit' },
    { label: 'Review', class: 'rounded-full bg-brand-50 px-3 py-1 dark:bg-brand-950' },
    { label: 'Publish' },
  ];
}
