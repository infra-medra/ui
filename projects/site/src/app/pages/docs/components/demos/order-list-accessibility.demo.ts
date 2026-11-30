import { Component, signal } from '@angular/core';
import { OrderListComponent } from '@medra.dev/ui';

interface PullRequest {
  readonly number: number;
  readonly title: string;
}

@Component({
  selector: 'app-order-list-accessibility-demo',
  imports: [OrderListComponent],
  templateUrl: './order-list-accessibility.demo.html',
})
export class OrderListAccessibilityDemo {
  protected readonly pullRequests = signal<PullRequest[]>([
    { number: 412, title: 'Add keyboard shortcuts to the editor' },
    { number: 418, title: 'Fix focus ring contrast in dark mode' },
    { number: 421, title: 'Document the release process' },
    { number: 425, title: 'Cache build artifacts in CI' },
  ]);
}
