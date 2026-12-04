import { Component, signal } from '@angular/core';
import { InplaceComponent, InplaceDisplayDirective } from '@medra.dev/ui';

interface Order {
  id: string;
  item: string;
  total: string;
}

@Component({
  selector: 'app-inplace-lazy-demo',
  imports: [InplaceComponent, InplaceDisplayDirective],
  templateUrl: './inplace-lazy.demo.html',
})
export class InplaceLazyDemo {
  protected readonly orders = signal<Order[] | null>(null);

  /** Loads the orders once, on the first activation, as a request to a server would. */
  protected load(): void {
    if (this.orders()) {
      return;
    }
    setTimeout(() => {
      this.orders.set([
        { id: 'A-1042', item: 'Desk lamp', total: '$48.00' },
        { id: 'A-1043', item: 'Notebook set', total: '$12.50' },
        { id: 'A-1044', item: 'Wireless mouse', total: '$29.90' },
      ]);
    }, 500);
  }
}
