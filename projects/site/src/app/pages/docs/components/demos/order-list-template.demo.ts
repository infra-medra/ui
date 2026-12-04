import { Component, signal } from '@angular/core';
import { ButtonDirective, IconComponent, OrderListComponent } from '@medra.dev/ui';

interface OnboardingTask {
  readonly title: string;
  readonly owner: string;
}

const PLAN: OnboardingTask[] = [
  { title: 'Set up the laptop', owner: 'IT desk' },
  { title: 'Meet the team', owner: 'Engineering manager' },
  { title: 'Ship a first small fix', owner: 'Onboarding buddy' },
  { title: 'Join the on-call shadow rotation', owner: 'Platform team' },
];

@Component({
  selector: 'app-order-list-template-demo',
  imports: [OrderListComponent, ButtonDirective, IconComponent],
  templateUrl: './order-list-template.demo.html',
})
export class OrderListTemplateDemo {
  protected readonly plan = signal<OnboardingTask[]>([...PLAN]);
  protected readonly selection = signal<readonly OnboardingTask[]>([]);

  protected clear(): void {
    this.plan.set([]);
    this.selection.set([]);
  }

  protected restore(): void {
    this.plan.set([...PLAN]);
  }
}
