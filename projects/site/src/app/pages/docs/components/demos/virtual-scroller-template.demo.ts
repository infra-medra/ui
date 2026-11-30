import { Component } from '@angular/core';
import { VirtualScrollerComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-virtual-scroller-template-demo',
  imports: [VirtualScrollerComponent],
  templateUrl: './virtual-scroller-template.demo.html',
})
export class VirtualScrollerTemplateDemo {
  /** 200 stops along a delivery route. */
  protected readonly stops = Array.from(
    { length: 200 },
    (_, i) => `Stop ${String.fromCharCode(65 + (i % 26))}${Math.floor(i / 26) + 1}`,
  );
}
