import { Component, signal } from '@angular/core';
import { OrderListComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-order-list-meta-key-demo',
  imports: [OrderListComponent],
  templateUrl: './order-list-meta-key.demo.html',
})
export class OrderListMetaKeyDemo {
  protected readonly playlist = signal(['Morning warm-up', 'Deep focus', 'Afternoon walk', 'Evening wind-down']);
}
