import { Component } from '@angular/core';
import { IconComponent, StepPanelComponent, StepperComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-stepper-template-demo',
  imports: [IconComponent, StepPanelComponent, StepperComponent],
  templateUrl: './stepper-template.demo.html',
})
export class StepperTemplateDemo {
  /** Icon and caption shown in each step header, in step order. */
  protected readonly details = [
    { icon: 'envelope', caption: 'Sign in' },
    { icon: 'creditCard', caption: 'How to pay' },
    { icon: 'check', caption: 'Place the order' },
  ];
}
