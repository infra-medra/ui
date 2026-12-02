import { Component } from '@angular/core';
import { InputTextDirective, StepPanelComponent, StepperComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-stepper-accessibility-demo',
  imports: [InputTextDirective, StepPanelComponent, StepperComponent],
  templateUrl: './stepper-accessibility.demo.html',
})
export class StepperAccessibilityDemo {}
