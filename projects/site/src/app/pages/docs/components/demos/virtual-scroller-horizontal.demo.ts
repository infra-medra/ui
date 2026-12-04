import { Component } from '@angular/core';
import { VirtualScrollerComponent } from '@medra.dev/ui';

interface Swatch {
  readonly name: string;
  readonly hue: number;
}

@Component({
  selector: 'app-virtual-scroller-horizontal-demo',
  imports: [VirtualScrollerComponent],
  templateUrl: './virtual-scroller-horizontal.demo.html',
})
export class VirtualScrollerHorizontalDemo {
  /** 1,000 hue steps, laid out in one scrolling row. */
  protected readonly swatches: Swatch[] = Array.from({ length: 1000 }, (_, i) => ({
    name: `Hue ${((i * 0.36) % 360).toFixed(1)}°`,
    hue: (i * 0.36) % 360,
  }));
}
