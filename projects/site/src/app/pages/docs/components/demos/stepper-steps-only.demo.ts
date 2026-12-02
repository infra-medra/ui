import { Component, signal } from '@angular/core';
import { ButtonDirective, StepsComponent, type StepItem } from '@medra.dev/ui';

@Component({
  selector: 'app-stepper-steps-only-demo',
  imports: [ButtonDirective, StepsComponent],
  templateUrl: './stepper-steps-only.demo.html',
})
export class StepperStepsOnlyDemo {
  protected readonly stages: StepItem[] = [
    { label: 'Design' },
    { label: 'Develop' },
    { label: 'Test' },
    { label: 'Release' },
  ];
  protected readonly stage = signal(0);
}
