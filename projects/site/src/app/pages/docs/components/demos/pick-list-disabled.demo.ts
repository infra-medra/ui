import { Component, signal } from '@angular/core';
import { ButtonDirective, PickListComponent } from '@medra.dev/ui';

interface Reviewer {
  readonly name: string;
  readonly expertise: string;
  readonly onLeave?: boolean;
}

@Component({
  selector: 'app-pick-list-disabled-demo',
  imports: [PickListComponent, ButtonDirective],
  templateUrl: './pick-list-disabled.demo.html',
})
export class PickListDisabledDemo {
  protected readonly available = signal<Reviewer[]>([
    { name: 'Lena Ortiz', expertise: 'Distributed systems' },
    { name: 'Hassan Ibrahim', expertise: 'Accessibility', onLeave: true },
    { name: 'Chidi Okafor', expertise: 'Security' },
  ]);

  protected readonly assigned = signal<Reviewer[]>([{ name: 'Marta Kowalski', expertise: 'Developer tooling' }]);
  protected readonly locked = signal(false);

  protected readonly onLeave = (reviewer: Reviewer): boolean => !!reviewer.onLeave;
}
