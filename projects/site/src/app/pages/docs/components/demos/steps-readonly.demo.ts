import { Component } from '@angular/core';
import { StepsComponent, type StepItem } from '@medra.dev/ui';

@Component({
  selector: 'app-steps-readonly-demo',
  imports: [StepsComponent],
  templateUrl: './steps-readonly.demo.html',
})
export class StepsReadonlyDemo {
  protected readonly items: StepItem[] = [
    { label: 'Ordered' },
    { label: 'Packed' },
    { label: 'Shipped' },
    { label: 'Delivered' },
  ];
}
