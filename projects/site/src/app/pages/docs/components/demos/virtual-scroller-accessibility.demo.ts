import { Component } from '@angular/core';
import { VirtualScrollerComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-virtual-scroller-accessibility-demo',
  imports: [VirtualScrollerComponent],
  templateUrl: './virtual-scroller-accessibility.demo.html',
})
export class VirtualScrollerAccessibilityDemo {
  /** 2,000 release entries; a screen reader still hears each row's place in the full list. */
  protected readonly notes = Array.from(
    { length: 2000 },
    (_, i) => `Version 1.${Math.floor(i / 10)}.${i % 10}: maintenance fixes`,
  );
}
