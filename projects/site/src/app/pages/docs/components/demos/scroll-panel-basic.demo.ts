import { Component } from '@angular/core';
import { ScrollPanelComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-scroll-panel-basic-demo',
  imports: [ScrollPanelComponent],
  templateUrl: './scroll-panel-basic.demo.html',
})
export class ScrollPanelBasicDemo {
  protected readonly entries = [
    { version: '2.4.0', note: 'Adds saved filters to the order list.' },
    { version: '2.3.2', note: 'Fixes a rounding error in invoice totals.' },
    { version: '2.3.1', note: 'Speeds up the search on large catalogs.' },
    { version: '2.3.0', note: 'Adds dark mode to the customer portal.' },
    { version: '2.2.4', note: 'Keeps the cart when a session expires.' },
    { version: '2.2.3', note: 'Shows delivery windows in the local time zone.' },
    { version: '2.2.0', note: 'Adds bulk editing for product prices.' },
    { version: '2.1.1', note: 'Fixes keyboard focus in the checkout steps.' },
    { version: '2.1.0', note: 'Adds gift messages to orders.' },
    { version: '2.0.0', note: 'Introduces the new dashboard.' },
  ];
}
