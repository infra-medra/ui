import { Component, signal } from '@angular/core';
import { ButtonDirective, OrderListComponent } from '@medra.dev/ui';

interface TourStop {
  readonly name: string;
  readonly country: string;
}

@Component({
  selector: 'app-order-list-filter-demo',
  imports: [OrderListComponent, ButtonDirective],
  templateUrl: './order-list-filter.demo.html',
})
export class OrderListFilterDemo {
  protected readonly cities = signal<TourStop[]>([
    { name: 'Lisbon', country: 'Portugal' },
    { name: 'Porto', country: 'Portugal' },
    { name: 'Madrid', country: 'Spain' },
    { name: 'Seville', country: 'Spain' },
    { name: 'Lyon', country: 'France' },
  ]);
}
