import { Component, signal } from '@angular/core';
import { ButtonDirective, OrderListComponent } from '@medra.dev/ui';

interface AgendaTopic {
  readonly title: string;
  readonly pinned?: boolean;
}

@Component({
  selector: 'app-order-list-disabled-demo',
  imports: [OrderListComponent, ButtonDirective],
  templateUrl: './order-list-disabled.demo.html',
})
export class OrderListDisabledDemo {
  protected readonly agenda = signal<AgendaTopic[]>([
    { title: 'Opening remarks', pinned: true },
    { title: 'Roadmap update' },
    { title: 'Demos' },
    { title: 'Open questions' },
  ]);

  protected readonly locked = signal(false);

  protected readonly isPinned = (topic: AgendaTopic): boolean => !!topic.pinned;
}
