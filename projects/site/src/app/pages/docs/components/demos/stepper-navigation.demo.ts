import { Component, signal } from '@angular/core';
import { ButtonDirective, StepPanelComponent, StepperComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-stepper-navigation-demo',
  imports: [ButtonDirective, StepPanelComponent, StepperComponent],
  templateUrl: './stepper-navigation.demo.html',
})
export class StepperNavigationDemo {
  protected readonly placed = signal(false);
}
