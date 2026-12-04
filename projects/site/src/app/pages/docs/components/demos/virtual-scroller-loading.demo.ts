import { Component, signal } from '@angular/core';
import { ButtonDirective, SkeletonComponent, VirtualScrollerComponent } from '@medra.dev/ui';

interface StockItem {
  readonly name: string;
  readonly quantity: number;
}

@Component({
  selector: 'app-virtual-scroller-loading-demo',
  imports: [VirtualScrollerComponent, SkeletonComponent, ButtonDirective],
  templateUrl: './virtual-scroller-loading.demo.html',
})
export class VirtualScrollerLoadingDemo {
  protected readonly stock: StockItem[] = Array.from({ length: 500 }, (_, i) => ({
    name: `Bin ${(i + 1).toString().padStart(3, '0')}`,
    quantity: (i * 13) % 120,
  }));
  protected readonly loading = signal(false);

  /** Simulates refreshing the inventory from a server. */
  protected reload(): void {
    this.loading.set(true);
    setTimeout(() => this.loading.set(false), 1200);
  }
}
