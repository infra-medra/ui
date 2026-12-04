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
    { icon: 'fa-solid fa-envelope', caption: 'Sign in' },
    { icon: 'fa-regular fa-credit-card', caption: 'How to pay' },
    { icon: 'fa-solid fa-check', caption: 'Place the order' },
  ];
}
