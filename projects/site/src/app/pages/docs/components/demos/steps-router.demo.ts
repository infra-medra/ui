import { Component } from '@angular/core';
import { StepsComponent, type StepItem } from '@medra.dev/ui';

@Component({
  selector: 'app-steps-router-demo',
  imports: [StepsComponent],
  templateUrl: './steps-router.demo.html',
})
export class StepsRouterDemo {
  protected readonly items: StepItem[] = [
    { label: 'Steps', routerLink: '/docs/components/steps' },
    { label: 'Stepper', routerLink: '/docs/components/stepper' },
    { label: 'Breadcrumb', routerLink: '/docs/components/breadcrumb' },
  ];
}
