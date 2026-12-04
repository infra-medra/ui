import { Component, signal } from '@angular/core';
import { OrderListComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-order-list-checkbox-demo',
  imports: [OrderListComponent],
  templateUrl: './order-list-checkbox.demo.html',
})
export class OrderListCheckboxDemo {
  protected readonly backlog = signal(['Sign-in with passkeys', 'Export reports as CSV', 'Dark mode for the dashboard', 'Audit log retention settings']);
}
