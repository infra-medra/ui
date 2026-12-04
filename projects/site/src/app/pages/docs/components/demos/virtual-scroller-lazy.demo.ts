import { Component, signal } from '@angular/core';
import {
  SkeletonComponent,
  VirtualScrollerComponent,
  type VirtualScrollerLazyLoadEvent,
} from '@medra.dev/ui';

interface Product {
  readonly name: string;
  readonly sku: string;
  readonly price: string;
}

const TOTAL = 1000;

function product(index: number): Product {
  const id = (index + 1).toString().padStart(4, '0');
  return {
    name: `Product ${id}`,
    sku: `SKU-${(index * 7919) % 100000}`,
    price: `$${((index % 90) + 9.99).toFixed(2)}`,
  };
}

@Component({
  selector: 'app-virtual-scroller-lazy-demo',
  imports: [VirtualScrollerComponent, SkeletonComponent],
  templateUrl: './virtual-scroller-lazy.demo.html',
})
export class VirtualScrollerLazyDemo {
  /** The catalog size is known up front; `null` marks a row not fetched yet. */
  protected readonly products = signal<(Product | null)[]>(
    Array.from({ length: TOTAL }, () => null),
  );
  protected readonly log = signal('Nothing requested yet.');

  protected onLazyLoad({ first, last }: VirtualScrollerLazyLoadEvent): void {
    this.log.set(`Requested rows ${first}–${last - 1}`);
    // Simulates a server round trip for one block of rows.
    setTimeout(() => {
      this.products.update((current) => {
        const next = [...current];
        for (let index = first; index < last; index++) {
          next[index] = product(index);
        }
        return next;
      });
    }, 400);
  }
}
