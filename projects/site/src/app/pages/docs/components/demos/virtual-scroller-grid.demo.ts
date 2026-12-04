import { Component } from '@angular/core';
import { VirtualScrollerComponent } from '@medra.dev/ui';

const ROWS = 1000;
const COLUMNS = 40;

@Component({
  selector: 'app-virtual-scroller-grid-demo',
  imports: [VirtualScrollerComponent],
  templateUrl: './virtual-scroller-grid.demo.html',
})
export class VirtualScrollerGridDemo {
  /** 1,000 rows of 40 cells, each labelled row-column. */
  protected readonly rows: string[][] = Array.from({ length: ROWS }, (_, row) =>
    Array.from({ length: COLUMNS }, (_, column) => `${row + 1}-${column + 1}`),
  );
}
