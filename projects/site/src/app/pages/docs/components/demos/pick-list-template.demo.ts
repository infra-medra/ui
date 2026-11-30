import { Component, signal } from '@angular/core';
import { PickListComponent } from '@medra.dev/ui';

interface Reviewer {
  readonly name: string;
  readonly expertise: string;
}

@Component({
  selector: 'app-pick-list-template-demo',
  imports: [PickListComponent],
  templateUrl: './pick-list-template.demo.html',
})
export class PickListTemplateDemo {
  protected readonly available = signal<Reviewer[]>([
    { name: 'Lena Ortiz', expertise: 'Distributed systems' },
    { name: 'Chidi Okafor', expertise: 'Security' },
    { name: 'Yuki Tanaka', expertise: 'Frontend performance' },
  ]);

  protected readonly assigned = signal<Reviewer[]>([]);

  protected initials(name: string): string {
    return name
      .split(' ')
      .map((part) => part[0])
      .join('');
  }
}
